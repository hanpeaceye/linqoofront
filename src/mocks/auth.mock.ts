import type { AuthUser, Contact, Gender } from '@/types/auth.types'
import { maskContact } from '@/utils/contact'
import { nicknameKey } from '@/utils/nickname'

/**
 * 목 인증 저장소.
 * 실제 서버의 users / user_contacts / verification_codes / sessions 를 브라우저에서 흉내낸다.
 * - 사용자와 세션은 localStorage 에 남아 새로고침해도 로그인 상태가 유지된다.
 * - 인증번호와 verifyToken 은 메모리에만 둬서 새로고침하면 무효가 된다(실제와 동일한 수명).
 */

const STORAGE_KEY = 'linkoo.mock.auth.v1'

export type StoredUser = AuthUser & {
  /** `${kind}:${정규화된 값}` — 실제 서버의 연락처 해시 자리 */
  contactKey: string
  nicknameKey: string
}

type PersistedState = {
  users: StoredUser[]
  sessions: Record<string, string>
  sessionToken: string | null
}

type PendingCode = {
  contactKey: string
  masked: string
  code: string
  attempts: number
  expiresAt: number
  resendAvailableAt: number
}

type PendingVerifyToken = {
  token: string
  contactKey: string
  contact: Contact
  masked: string
  userId: string | null
  expiresAt: number
  consumed: boolean
}

export const contactKeyOf = (contact: Contact) => `${contact.kind}:${contact.value}`

const SEED: Array<{ nickname: string; gender: Gender; avatarPreset: string; contact: Contact }> = [
  { nickname: '민지', gender: 'female', avatarPreset: 'f1', contact: { kind: 'phone', value: '01012345678' } },
  { nickname: '준호', gender: 'male', avatarPreset: 'm2', contact: { kind: 'email', value: 'junho@linkoo.app' } },
  { nickname: '서연', gender: 'female', avatarPreset: 'f3', contact: { kind: 'email', value: 'seoyeon@linkoo.app' } },
  { nickname: '태훈', gender: 'male', avatarPreset: 'm4', contact: { kind: 'email', value: 'taehoon@linkoo.app' } },
]

function seedUsers(): StoredUser[] {
  return SEED.map((entry, index) => ({
    id: `user-${index + 1}`,
    nickname: entry.nickname,
    nicknameKey: nicknameKey(entry.nickname),
    gender: entry.gender,
    avatarPreset: entry.avatarPreset,
    contact: { kind: entry.contact.kind, masked: maskContact(entry.contact) },
    contactKey: contactKeyOf(entry.contact),
    createdAt: new Date(2026, 0, 10 + index).toISOString(),
  }))
}

function readState(): PersistedState {
  const fallback: PersistedState = { users: seedUsers(), sessions: {}, sessionToken: null }
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    if (!Array.isArray(parsed.users) || parsed.users.length === 0) return fallback
    return {
      users: parsed.users,
      sessions: parsed.sessions ?? {},
      sessionToken: parsed.sessionToken ?? null,
    }
  } catch {
    return fallback
  }
}

let state: PersistedState = readState()

function persist() {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // 프라이빗 모드 등 저장이 막힌 환경에서는 메모리 상태로만 동작한다.
  }
}

const codes = new Map<string, PendingCode>()
const verifyTokens = new Map<string, PendingVerifyToken>()

const randomId = () =>
  globalThis.crypto?.randomUUID?.() ?? `id-${Math.random().toString(36).slice(2, 11)}`

export const authDb = {
  listUsers: () => state.users,

  findUserByContact(contact: Contact): StoredUser | null {
    const key = contactKeyOf(contact)
    return state.users.find((user) => user.contactKey === key) ?? null
  },

  isNicknameTaken(nickname: string, exceptUserId?: string): boolean {
    const key = nicknameKey(nickname)
    return state.users.some((user) => user.nicknameKey === key && user.id !== exceptUserId)
  },

  createUser(input: {
    nickname: string
    gender: Gender
    avatarPreset: string | null
    contact: Contact
  }): StoredUser {
    const user: StoredUser = {
      id: `user-${randomId()}`,
      nickname: input.nickname,
      nicknameKey: nicknameKey(input.nickname),
      gender: input.gender,
      avatarPreset: input.avatarPreset,
      contact: { kind: input.contact.kind, masked: maskContact(input.contact) },
      contactKey: contactKeyOf(input.contact),
      createdAt: new Date().toISOString(),
    }
    state.users = [...state.users, user]
    persist()
    return user
  },

  /** 프로필 수정. 실제 서버의 PATCH /users/me 자리. */
  updateUser(userId: string, patch: Partial<Omit<StoredUser, 'id'>>): StoredUser {
    const existing = state.users.find((user) => user.id === userId)
    if (!existing) throw new Error(`user not found: ${userId}`)

    const updated: StoredUser = { ...existing, ...patch }
    state.users = state.users.map((user) => (user.id === userId ? updated : user))
    persist()
    return updated
  },

  createSession(userId: string): string {
    const token = `sess-${randomId()}`
    state.sessions = { ...state.sessions, [token]: userId }
    state.sessionToken = token
    persist()
    return token
  },

  currentUser(): StoredUser | null {
    const token = state.sessionToken
    if (!token) return null
    const userId = state.sessions[token]
    if (!userId) return null
    return state.users.find((user) => user.id === userId) ?? null
  },

  clearSession() {
    const token = state.sessionToken
    if (token) {
      const { [token]: _removed, ...rest } = state.sessions
      state.sessions = rest
    }
    state.sessionToken = null
    persist()
  },

  /** 개발 편의: 시드 상태로 되돌린다. */
  reset() {
    state = { users: seedUsers(), sessions: {}, sessionToken: null }
    codes.clear()
    verifyTokens.clear()
    persist()
  },

  putCode(entry: PendingCode) {
    codes.set(entry.contactKey, entry)
  },

  getCode(contactKey: string): PendingCode | null {
    return codes.get(contactKey) ?? null
  },

  dropCode(contactKey: string) {
    codes.delete(contactKey)
  },

  putVerifyToken(entry: PendingVerifyToken) {
    verifyTokens.set(entry.token, entry)
  },

  getVerifyToken(token: string): PendingVerifyToken | null {
    return verifyTokens.get(token) ?? null
  },

  consumeVerifyToken(token: string) {
    const entry = verifyTokens.get(token)
    if (entry) verifyTokens.set(token, { ...entry, consumed: true })
  },

  newToken: () => `vt-${randomId()}`,
}

export type { PendingCode, PendingVerifyToken }
