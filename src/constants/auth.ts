import type { AvatarPreset, Gender } from '@/types/auth.types'

export const NICKNAME_MIN = 2
export const NICKNAME_MAX = 12

/** 완성형 한글·영문·숫자·밑줄만 허용 (자모 단독·공백·이모지 불가) */
export const NICKNAME_PATTERN = /^[가-힣a-zA-Z0-9_]+$/

export const RESERVED_NICKNAMES = new Set([
  'admin',
  'administrator',
  'linkoo',
  'official',
  'root',
  'support',
  'system',
  '고객센터',
  '공지',
  '관리자',
  '링쿠',
  '시스템',
  '운영자',
])

export const OTP = {
  length: 6,
  /** 인증번호 유효 시간 */
  ttlSec: 300,
  /** 재발송 쿨다운 */
  resendCooldownSec: 60,
  /** 코드당 확인 시도 한도 */
  maxAttempts: 5,
  /** 인증 통과 증명 토큰 수명 (닉네임·아바타 입력 시간) */
  verifyTokenTtlSec: 900,
} as const

export const TERMS = {
  serviceVersion: '2026-08-24',
  privacyVersion: '2026-08-24',
} as const

const image = (seed: string) =>
  `https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}&backgroundType=gradientLinear`

/**
 * 기획: 대표 아바타는 성별당 5개 이하.
 * key 는 링쿠 3D 클라이언트의 avatarPreset 값과 동일하게 맞춰둔다.
 */
export const AVATAR_PRESETS: AvatarPreset[] = [
  { key: 'm1', gender: 'male', label: '남성 1', imageUrl: image('linkoo-m1'), accent: '#4a5568' },
  { key: 'm2', gender: 'male', label: '남성 2', imageUrl: image('linkoo-m2'), accent: '#2d3748' },
  { key: 'm3', gender: 'male', label: '남성 3', imageUrl: image('linkoo-m3'), accent: '#553c9a' },
  { key: 'm4', gender: 'male', label: '남성 4', imageUrl: image('linkoo-m4'), accent: '#2c5282' },
  { key: 'f1', gender: 'female', label: '여성 1', imageUrl: image('linkoo-f1'), accent: '#c53030' },
  { key: 'f2', gender: 'female', label: '여성 2', imageUrl: image('linkoo-f2'), accent: '#b83280' },
  { key: 'f3', gender: 'female', label: '여성 3', imageUrl: image('linkoo-f3'), accent: '#805ad5' },
  { key: 'f4', gender: 'female', label: '여성 4', imageUrl: image('linkoo-f4'), accent: '#dd6b20' },
]

export const presetsForGender = (gender: Gender) =>
  AVATAR_PRESETS.filter((preset) => preset.gender === gender)

export const findPreset = (key: string | null | undefined) =>
  key ? (AVATAR_PRESETS.find((preset) => preset.key === key) ?? null) : null

export const GENDER_LABEL: Record<Gender, string> = {
  male: '남자',
  female: '여자',
}
