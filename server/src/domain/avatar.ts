export type Gender = 'male' | 'female'

export type AvatarPreset = {
  key: string
  gender: Gender
  label: string
  imageUrl: string
  accent: string
}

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

export const defaultPresetFor = (gender: Gender) => presetsForGender(gender)[0]?.key ?? null

export function isValidPreset(key: string, gender: Gender): boolean {
  return AVATAR_PRESETS.some((preset) => preset.key === key && preset.gender === gender)
}
