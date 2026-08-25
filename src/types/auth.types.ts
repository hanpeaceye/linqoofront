export type ContactKind = 'phone' | 'email'
export type Gender = 'male' | 'female'

export type Contact = {
  kind: ContactKind
  value: string
}

/** 서버가 내려주는 마스킹된 연락처 (원문은 보관하지 않는다) */
export type MaskedContact = {
  kind: ContactKind
  masked: string
}

export type AuthUser = {
  id: string
  nickname: string
  gender: Gender
  avatarPreset: string | null
  contact: MaskedContact
  createdAt: string
}

export type TermsAgreement = {
  service: boolean
  privacy: boolean
}

export type VerifyStartResult = {
  masked: string
  /** 인증번호 유효 시간 */
  expiresInSec: number
  /** 재발송 가능해지기까지 남은 시간 */
  resendAfterSec: number
  /** 개발 모드에서만 내려온다. 운영에서는 항상 undefined. */
  devCode?: string
}

export type VerifyConfirmResult = {
  verifyToken: string
  /** 이미 가입된 연락처면 true → 가입 단계를 건너뛰고 바로 로그인한다. */
  registered: boolean
  nickname?: string
}

export type SignupInput = {
  verifyToken: string
  nickname: string
  gender: Gender
  /** 선택 항목. 건너뛰면 null. */
  avatarPreset?: string | null
  agreements: TermsAgreement
}

/** 가입 후 프로필 수정. 세 값 모두 현재 값을 채워 보낸다(부분 수정 아님). */
export type ProfileUpdateInput = {
  nickname: string
  gender: Gender
  avatarPreset: string | null
}

export type NicknameAvailability = {
  available: boolean
  reason?: 'too_short' | 'too_long' | 'charset' | 'reserved' | 'taken'
  message?: string
}

export type AuthErrorCode =
  | 'invalid_contact'
  | 'invalid_nickname'
  | 'nickname_taken'
  | 'nickname_reserved'
  | 'code_expired'
  | 'code_mismatch'
  | 'code_attempts_exceeded'
  | 'resend_too_soon'
  | 'verify_token_invalid'
  | 'contact_already_registered'
  | 'terms_required'
  | 'rate_limited'
  | 'unauthorized'
  | 'network_error'

export type AvatarPreset = {
  key: string
  gender: Gender
  label: string
  imageUrl: string
  accent: string
}
