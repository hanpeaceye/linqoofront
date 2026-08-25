import type { ContactKind } from '@/types/auth.types'

// 정규화·마스킹 규칙은 서버와 공유한다 (shared/rules/contact).
export {
  CONTACT_ERROR,
  maskContact,
  normalizeContact,
  normalizeEmail,
  normalizePhone,
} from '@shared/rules/contact'

/** 입력 중 화면 표시용 하이픈. 010-1234-5678 (서버는 쓰지 않는 화면 전용 규칙) */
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

