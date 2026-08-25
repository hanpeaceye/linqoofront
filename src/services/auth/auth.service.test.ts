import { beforeEach, describe, expect, it } from 'vitest'

import { authDb } from '@/mocks/auth.mock'
import {
  AuthError,
  checkNicknameAvailability,
  confirmVerification,
  fetchSession,
  logout,
  signup,
  startVerification,
  updateProfile,
} from '@/services/auth/auth.service'
import type { TermsAgreement } from '@/types/auth.types'

const AGREED: TermsAgreement = { service: true, privacy: true }
const NEW_EMAIL = 'newbie@linkoo.app'
/** 시드 사용자 민지 */
const SEEDED_PHONE = '010-1234-5678'

beforeEach(() => {
  authDb.reset()
})

/** 발송 → 확인까지 한 번에 (개발 모드에서만 내려오는 devCode 를 쓴다) */
async function verify(kind: 'email' | 'phone', value: string) {
  const started = await startVerification({ kind, value })
  expect(started.devCode).toMatch(/^\d{6}$/)
  return confirmVerification({ kind, value, code: started.devCode as string })
}

describe('연락처 인증', () => {
  it('마스킹된 연락처만 돌려준다 (원문은 응답에 없다)', async () => {
    const started = await startVerification({ kind: 'email', value: NEW_EMAIL })
    expect(started.masked).toBe('ne****@linkoo.app')
    expect(JSON.stringify(started)).not.toContain(NEW_EMAIL)
  })

  it('형식이 틀린 연락처는 발송하지 않는다', async () => {
    await expect(startVerification({ kind: 'email', value: 'nope' })).rejects.toMatchObject({
      code: 'invalid_contact',
    })
  })

  it('쿨다운 중 재발송을 막고 남은 시간을 알려준다', async () => {
    await startVerification({ kind: 'email', value: NEW_EMAIL })
    const error = await startVerification({ kind: 'email', value: NEW_EMAIL }).catch((e) => e)
    expect(error).toBeInstanceOf(AuthError)
    expect(error.code).toBe('resend_too_soon')
    expect(error.detail.retryAfterSec).toBeGreaterThan(0)
  })

  it('틀린 인증번호는 남은 시도 횟수를 알려준다', async () => {
    await startVerification({ kind: 'email', value: NEW_EMAIL })
    const error = await confirmVerification({
      kind: 'email',
      value: NEW_EMAIL,
      code: '000000',
    }).catch((e) => e)
    expect(error.code).toBe('code_mismatch')
    expect(error.detail.remainingAttempts).toBe(4)
  })

  it('이미 가입된 연락처는 가입이 아니라 로그인으로 이어진다', async () => {
    const confirmed = await verify('phone', SEEDED_PHONE)
    expect(confirmed.registered).toBe(true)
    expect(confirmed.nickname).toBe('민지')
  })
})

describe('가입', () => {
  it('가입하면 세션이 생긴다', async () => {
    const confirmed = await verify('email', NEW_EMAIL)
    const user = await signup({
      verifyToken: confirmed.verifyToken,
      nickname: '새친구',
      gender: 'female',
      avatarPreset: 'f2',
      agreements: AGREED,
    })

    expect(user).toMatchObject({ nickname: '새친구', gender: 'female', avatarPreset: 'f2' })
    // 연락처는 마스킹된 형태로만 들고 다닌다
    expect(user.contact.masked).toBe('ne****@linkoo.app')
    await expect(fetchSession()).resolves.toMatchObject({ id: user.id })
  })

  it('필수 약관에 동의하지 않으면 거절한다', async () => {
    const confirmed = await verify('email', NEW_EMAIL)
    await expect(
      signup({
        verifyToken: confirmed.verifyToken,
        nickname: '새친구',
        gender: 'female',
        agreements: { service: true, privacy: false },
      }),
    ).rejects.toMatchObject({ code: 'terms_required' })
  })

  it('이미 쓰는 닉네임은 거절한다', async () => {
    const confirmed = await verify('email', NEW_EMAIL)
    await expect(
      signup({
        verifyToken: confirmed.verifyToken,
        nickname: '민지',
        gender: 'female',
        agreements: AGREED,
      }),
    ).rejects.toMatchObject({ code: 'nickname_taken' })
  })

  it('한 번 쓴 인증 토큰은 다시 쓸 수 없다', async () => {
    const confirmed = await verify('email', NEW_EMAIL)
    await signup({
      verifyToken: confirmed.verifyToken,
      nickname: '새친구',
      gender: 'female',
      agreements: AGREED,
    })
    await expect(
      signup({
        verifyToken: confirmed.verifyToken,
        nickname: '또다른이',
        gender: 'male',
        agreements: AGREED,
      }),
    ).rejects.toMatchObject({ code: 'verify_token_invalid' })
  })
})

describe('프로필 수정', () => {
  async function signupAndLogin() {
    const confirmed = await verify('email', NEW_EMAIL)
    return signup({
      verifyToken: confirmed.verifyToken,
      nickname: '새친구',
      gender: 'female',
      avatarPreset: 'f2',
      agreements: AGREED,
    })
  }

  it('닉네임·성별·아바타를 바꾼다', async () => {
    await signupAndLogin()
    const updated = await updateProfile({ nickname: '바뀐이름', gender: 'female', avatarPreset: 'f4' })

    expect(updated).toMatchObject({ nickname: '바뀐이름', avatarPreset: 'f4' })
    await expect(fetchSession()).resolves.toMatchObject({ nickname: '바뀐이름' })
  })

  it('성별을 바꾸면 맞지 않는 아바타 프리셋은 비운다', async () => {
    await signupAndLogin()
    const updated = await updateProfile({ nickname: '새친구', gender: 'male', avatarPreset: 'f2' })
    expect(updated.avatarPreset).toBeNull()
  })

  it('내 닉네임을 그대로 두는 것은 중복이 아니다', async () => {
    await signupAndLogin()
    await expect(
      updateProfile({ nickname: '새친구', gender: 'female', avatarPreset: 'f2' }),
    ).resolves.toMatchObject({ nickname: '새친구' })
  })

  it('다른 사람이 쓰는 닉네임은 거절한다', async () => {
    await signupAndLogin()
    await expect(
      updateProfile({ nickname: '민지', gender: 'female', avatarPreset: 'f2' }),
    ).rejects.toMatchObject({ code: 'nickname_taken' })
  })

  it('로그인하지 않았으면 거절한다', async () => {
    await logout()
    await expect(
      updateProfile({ nickname: '아무개', gender: 'male', avatarPreset: 'm1' }),
    ).rejects.toMatchObject({ code: 'unauthorized' })
  })
})

describe('닉네임 중복 확인', () => {
  it('쓰이는 닉네임은 사용 불가로 본다', async () => {
    await expect(checkNicknameAvailability('민지')).resolves.toMatchObject({
      available: false,
      reason: 'taken',
    })
  })

  it('본인을 제외하면 자기 닉네임은 사용 가능하다', async () => {
    const me = authDb.listUsers().find((user) => user.nickname === '민지')
    await expect(checkNicknameAvailability('민지', me?.id)).resolves.toMatchObject({
      available: true,
    })
  })

  it('형식이 틀리면 서버를 거치지 않고 사유를 돌려준다', async () => {
    await expect(checkNicknameAvailability('ㄱ')).resolves.toMatchObject({ reason: 'too_short' })
  })
})
