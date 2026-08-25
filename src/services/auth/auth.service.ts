import { OTP, findPreset } from '@/constants/auth'
import { authDb, contactKeyOf, type StoredUser } from '@/mocks/auth.mock'
import { mockDelay } from '@/mocks/delay'
import type {
  AuthErrorCode,
  AuthUser,
  Contact,
  ContactKind,
  NicknameAvailability,
  ProfileUpdateInput,
  SignupInput,
  VerifyConfirmResult,
  VerifyStartResult,
} from '@/types/auth.types'
import { CONTACT_ERROR, maskContact, normalizeContact } from '@/utils/contact'
import { checkNickname, nicknameKey } from '@/utils/nickname'

/**
 * 인증 API 클라이언트.
 * 지금은 목으로 동작하지만 시그니처는 실제 서버 계약과 동일하다.
 * 서버가 붙으면 이 파일의 본문만 fetch 로 바꾸면 되고 화면은 수정할 필요가 없다.
 */

export class AuthError extends Error {
  readonly code: AuthErrorCode
  readonly detail: Record<string, unknown>

  constructor(code: AuthErrorCode, message: string, detail: Record<string, unknown> = {}) {
    super(message)
    this.name = 'AuthError'
    this.code = code
    this.detail = detail
  }
}

// Vite 밖(테스트 러너 등)에서도 안전하게 읽는다.
const isDev = Boolean(import.meta.env?.DEV)

const now = () => Date.now()
const seconds = (ms: number) => Math.max(0, Math.ceil(ms / 1000))
const randomCode = () =>
  Array.from({ length: OTP.length }, () => Math.floor(Math.random() * 10)).join('')

function toAuthUser(user: StoredUser): AuthUser {
  const { contactKey: _contactKey, nicknameKey: _nicknameKey, ...rest } = user
  return rest
}

function requireContact(kind: ContactKind, value: string): Contact {
  const contact = normalizeContact(kind, value)
  if (!contact) throw new AuthError('invalid_contact', CONTACT_ERROR[kind])
  return contact
}

/** 1단계: 인증번호 발송 */
export async function startVerification(input: {
  kind: ContactKind
  value: string
}): Promise<VerifyStartResult> {
  const contact = requireContact(input.kind, input.value)
  const key = contactKeyOf(contact)
  const existing = authDb.getCode(key)

  if (existing && existing.resendAvailableAt > now()) {
    throw new AuthError('resend_too_soon', '잠시 후 다시 시도해주세요.', {
      retryAfterSec: seconds(existing.resendAvailableAt - now()),
    })
  }

  await mockDelay(500)

  const masked = maskContact(contact)
  const code = randomCode()
  authDb.putCode({
    contactKey: key,
    masked,
    code,
    attempts: 0,
    expiresAt: now() + OTP.ttlSec * 1000,
    resendAvailableAt: now() + OTP.resendCooldownSec * 1000,
  })

  // 실제 서버에서는 SMS/이메일로 나가고, 운영 모드에서는 devCode 를 절대 내려주지 않는다.
  if (isDev) {
    console.info(`[mock-auth] ${masked} 인증번호: ${code}`)
  }

  return {
    masked,
    expiresInSec: OTP.ttlSec,
    resendAfterSec: OTP.resendCooldownSec,
    devCode: isDev ? code : undefined,
  }
}

/** 2단계: 인증번호 확인 → 가입/로그인에 쓸 1회용 토큰 발급 */
export async function confirmVerification(input: {
  kind: ContactKind
  value: string
  code: string
}): Promise<VerifyConfirmResult> {
  const contact = requireContact(input.kind, input.value)
  const key = contactKeyOf(contact)

  await mockDelay(400)

  const pending = authDb.getCode(key)
  if (!pending || pending.expiresAt <= now()) {
    authDb.dropCode(key)
    throw new AuthError('code_expired', '인증번호가 만료됐어요. 다시 받아주세요.')
  }
  if (pending.attempts >= OTP.maxAttempts) {
    authDb.dropCode(key)
    throw new AuthError('code_attempts_exceeded', '시도 횟수를 초과했어요. 인증번호를 다시 받아주세요.')
  }
  if (pending.code !== input.code.trim()) {
    const attempts = pending.attempts + 1
    authDb.putCode({ ...pending, attempts })
    const remaining = OTP.maxAttempts - attempts
    if (remaining <= 0) {
      authDb.dropCode(key)
      throw new AuthError('code_attempts_exceeded', '시도 횟수를 초과했어요. 인증번호를 다시 받아주세요.')
    }
    throw new AuthError('code_mismatch', `인증번호가 맞지 않아요. (${remaining}회 남음)`, {
      remainingAttempts: remaining,
    })
  }

  authDb.dropCode(key)

  const existingUser = authDb.findUserByContact(contact)
  const token = authDb.newToken()
  authDb.putVerifyToken({
    token,
    contactKey: key,
    contact,
    masked: maskContact(contact),
    userId: existingUser?.id ?? null,
    expiresAt: now() + OTP.verifyTokenTtlSec * 1000,
    consumed: false,
  })

  return {
    verifyToken: token,
    registered: Boolean(existingUser),
    nickname: existingUser?.nickname,
  }
}

function takeVerifyToken(token: string) {
  const entry = authDb.getVerifyToken(token)
  if (!entry || entry.consumed || entry.expiresAt <= now()) {
    throw new AuthError('verify_token_invalid', '인증이 만료됐어요. 처음부터 다시 진행해주세요.')
  }
  return entry
}

/** 3단계: 신규 가입 */
export async function signup(input: SignupInput): Promise<AuthUser> {
  const entry = takeVerifyToken(input.verifyToken)

  if (!input.agreements.service || !input.agreements.privacy) {
    throw new AuthError('terms_required', '필수 약관에 동의해주세요.')
  }

  const nickname = checkNickname(input.nickname)
  if (!nickname.ok) {
    throw new AuthError(
      nickname.reason === 'reserved' ? 'nickname_reserved' : 'invalid_nickname',
      nickname.message,
    )
  }

  await mockDelay(600)

  if (entry.userId) {
    throw new AuthError('contact_already_registered', '이미 가입된 연락처예요. 로그인으로 진행해주세요.')
  }
  if (authDb.isNicknameTaken(nickname.value)) {
    throw new AuthError('nickname_taken', '이미 사용 중인 닉네임이에요.')
  }

  const user = authDb.createUser({
    nickname: nickname.value,
    gender: input.gender,
    avatarPreset: input.avatarPreset ?? null,
    contact: entry.contact,
  })

  authDb.consumeVerifyToken(input.verifyToken)
  authDb.createSession(user.id)
  return toAuthUser(user)
}

/** 이미 가입된 연락처: 인증만으로 로그인 */
export async function loginWithVerifyToken(verifyToken: string): Promise<AuthUser> {
  const entry = takeVerifyToken(verifyToken)
  if (!entry.userId) {
    throw new AuthError('verify_token_invalid', '가입 정보를 찾을 수 없어요. 처음부터 다시 진행해주세요.')
  }

  await mockDelay(400)

  const user = authDb.listUsers().find((item) => item.id === entry.userId)
  if (!user) throw new AuthError('verify_token_invalid', '가입 정보를 찾을 수 없어요.')

  authDb.consumeVerifyToken(verifyToken)
  authDb.createSession(user.id)
  return toAuthUser(user)
}

/** 현재 세션. 비로그인은 에러가 아니라 null 이다. */
export async function fetchSession(): Promise<AuthUser | null> {
  await mockDelay(200)
  const user = authDb.currentUser()
  return user ? toAuthUser(user) : null
}

export async function logout(): Promise<void> {
  await mockDelay(150)
  authDb.clearSession()
}

/**
 * 닉네임 입력 중 실시간 확인.
 * exceptUserId 를 주면 그 사용자가 이미 쓰고 있는 닉네임은 중복으로 보지 않는다
 * (프로필 수정 화면에서 자기 닉네임이 "이미 사용 중" 으로 뜨는 것을 막는다).
 */
export async function checkNicknameAvailability(
  value: string,
  exceptUserId?: string,
): Promise<NicknameAvailability> {
  const result = checkNickname(value)
  if (!result.ok) {
    return { available: false, reason: result.reason, message: result.message }
  }

  await mockDelay(250)

  if (authDb.isNicknameTaken(result.value, exceptUserId)) {
    return { available: false, reason: 'taken', message: '이미 사용 중인 닉네임이에요.' }
  }
  return { available: true }
}

/** 프로필 수정 (닉네임·성별·아바타) */
export async function updateProfile(input: ProfileUpdateInput): Promise<AuthUser> {
  const current = authDb.currentUser()
  if (!current) throw new AuthError('unauthorized', '로그인이 필요해요.')

  const nickname = checkNickname(input.nickname)
  if (!nickname.ok) {
    throw new AuthError(
      nickname.reason === 'reserved' ? 'nickname_reserved' : 'invalid_nickname',
      nickname.message,
    )
  }

  await mockDelay(400)

  if (authDb.isNicknameTaken(nickname.value, current.id)) {
    throw new AuthError('nickname_taken', '이미 사용 중인 닉네임이에요.')
  }

  // 아바타 프리셋은 성별로 나뉜다. 성별을 바꾸면 맞지 않는 프리셋은 비워둔다.
  const preset = findPreset(input.avatarPreset)
  const avatarPreset = preset?.gender === input.gender ? preset.key : null

  const updated = authDb.updateUser(current.id, {
    nickname: nickname.value,
    nicknameKey: nicknameKey(nickname.value),
    gender: input.gender,
    avatarPreset,
  })

  return toAuthUser(updated)
}
