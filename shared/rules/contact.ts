/**
 * 연락처(휴대폰·이메일) 규칙 — 프론트와 서버가 같은 파일을 본다.
 * 정규화 결과가 갈라지면 같은 사람이 다른 계정으로 갈라진다(연락처가 계정 식별자다).
 */

export type ContactKind = 'phone' | 'email'
export type Contact = { kind: ContactKind; value: string }

const KR_MOBILE = /^01[016789][0-9]{7,8}$/
const EMAIL = /^[^\s@]+@[^\s@.]+\.[^\s@]+$/

/** 010-1234-5678, +82 10 1234 5678 등을 01012345678 로 정규화한다. */
export function normalizePhone(input: string): string | null {
  let digits = input.replace(/[^0-9+]/g, '')
  if (digits.startsWith('+82')) digits = `0${digits.slice(3)}`
  else if (digits.startsWith('82') && !digits.startsWith('820')) digits = `0${digits.slice(2)}`
  digits = digits.replace(/[^0-9]/g, '')
  return KR_MOBILE.test(digits) ? digits : null
}

export function normalizeEmail(input: string): string | null {
  const value = input.trim().toLowerCase()
  if (value.length > 254) return null
  return EMAIL.test(value) ? value : null
}

/** 입력값을 정규화한다. 형식이 틀리면 null. */
export function normalizeContact(kind: ContactKind, value: string): Contact | null {
  const normalized = kind === 'phone' ? normalizePhone(value) : normalizeEmail(value)
  return normalized ? { kind, value: normalized } : null
}

/** 화면과 로그에 노출할 마스킹 문자열. */
export function maskContact(contact: Contact): string {
  if (contact.kind === 'phone') {
    return `${contact.value.slice(0, 3)}-****-${contact.value.slice(-4)}`
  }
  const [local = '', domain = ''] = contact.value.split('@')
  const visible = local.slice(0, Math.min(2, local.length))
  return `${visible}${'*'.repeat(Math.max(1, local.length - visible.length))}@${domain}`
}

export const CONTACT_ERROR: Record<ContactKind, string> = {
  phone: '휴대폰 번호 형식을 확인해주세요.',
  email: '이메일 주소 형식을 확인해주세요.',
}
