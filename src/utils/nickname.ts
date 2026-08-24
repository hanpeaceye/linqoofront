import {
  NICKNAME_MAX,
  NICKNAME_MIN,
  NICKNAME_PATTERN,
  RESERVED_NICKNAMES,
} from '@/constants/auth'

export type NicknameCheck =
  | { ok: true; value: string; key: string }
  | { ok: false; reason: 'too_short' | 'too_long' | 'charset' | 'reserved'; message: string }

/** 화면과 목 서비스가 같은 규칙을 쓰도록 한 곳에서만 판정한다. */
export function checkNickname(input: string): NicknameCheck {
  const value = input.trim().normalize('NFC')
  const length = countGraphemes(value)

  if (length < NICKNAME_MIN) {
    return { ok: false, reason: 'too_short', message: `닉네임은 ${NICKNAME_MIN}자 이상이어야 해요.` }
  }
  if (length > NICKNAME_MAX) {
    return { ok: false, reason: 'too_long', message: `닉네임은 ${NICKNAME_MAX}자까지 쓸 수 있어요.` }
  }
  if (!NICKNAME_PATTERN.test(value)) {
    return { ok: false, reason: 'charset', message: '한글·영문·숫자·밑줄만 쓸 수 있어요.' }
  }

  const key = value.toLowerCase()
  if (RESERVED_NICKNAMES.has(key)) {
    return { ok: false, reason: 'reserved', message: '사용할 수 없는 닉네임이에요.' }
  }

  return { ok: true, value, key }
}

/** 서로게이트 페어(이모지 등)를 1자로 세기 위해 코드포인트 기준으로 센다. */
export function countGraphemes(value: string): number {
  return [...value.normalize('NFC')].length
}

export const nicknameKey = (value: string) => value.trim().normalize('NFC').toLowerCase()
