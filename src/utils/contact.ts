import type { Contact, ContactKind } from '@/types/auth.types'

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

export function maskContact(contact: Contact): string {
  if (contact.kind === 'phone') {
    return `${contact.value.slice(0, 3)}-****-${contact.value.slice(-4)}`
  }
  const [local = '', domain = ''] = contact.value.split('@')
  const visible = local.slice(0, Math.min(2, local.length))
  return `${visible}${'*'.repeat(Math.max(1, local.length - visible.length))}@${domain}`
}

/** 입력 중 화면 표시용 하이픈. 010-1234-5678 */
export function formatPhoneInput(input: string): string {
  const digits = input.replace(/[^0-9]/g, '').slice(0, 11)
  if (digits.length < 4) return digits
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`
  return `${digits.slice(0, 3)}-${digits.slice(3, digits.length - 4)}-${digits.slice(-4)}`
}

export const CONTACT_LABEL: Record<ContactKind, string> = {
  phone: '휴대폰',
  email: '이메일',
}

export const CONTACT_ERROR: Record<ContactKind, string> = {
  phone: '휴대폰 번호 형식을 확인해주세요.',
  email: '이메일 주소 형식을 확인해주세요.',
}
