import {
  CONTACT_ERROR,
  normalizeContact as normalize,
  type Contact,
} from '../../../shared/rules/contact.js'
import { ApiError } from '../lib/errors.js'

// 정규화·마스킹 규칙은 프론트와 공유한다 (shared/rules/contact).
export {
  maskContact,
  normalizeEmail,
  normalizePhone,
  type Contact,
  type ContactKind,
} from '../../../shared/rules/contact.js'

/** 형식이 틀리면 API 오류로 바꾼다 (서버 전용). */
export function normalizeContact(contact: Contact): Contact {
  const normalized = normalize(contact.kind, contact.value)
  if (!normalized) throw new ApiError('invalid_contact', CONTACT_ERROR[contact.kind])
  return normalized
}
