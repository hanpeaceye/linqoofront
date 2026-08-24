import { ApiError } from '../lib/errors.js'

export const NICKNAME_MIN = 2
export const NICKNAME_MAX = 12

/** 완성형 한글·영문·숫자·밑줄만 허용한다. (자모 단독, 공백, 이모지 불가) */
const ALLOWED = /^[가-힣a-zA-Z0-9_]+$/

const RESERVED = new Set([
  'admin',
  'administrator',
  'linkoo',
  'root',
  'system',
  'official',
  'support',
  '관리자',
  '고객센터',
  '링쿠',
  '시스템',
  '운영자',
  '공지',
])

export type NicknameCheck =
  | { ok: true; value: string; key: string }
  | { ok: false; reason: 'too_short' | 'too_long' | 'charset' | 'reserved'; message: string }

export function checkNickname(input: string): NicknameCheck {
  const value = input.trim().normalize('NFC')
  const length = [...value].length

  if (length < NICKNAME_MIN) {
    return { ok: false, reason: 'too_short', message: `닉네임은 ${NICKNAME_MIN}자 이상이어야 해요.` }
  }
  if (length > NICKNAME_MAX) {
    return { ok: false, reason: 'too_long', message: `닉네임은 ${NICKNAME_MAX}자까지 쓸 수 있어요.` }
  }
  if (!ALLOWED.test(value)) {
    return { ok: false, reason: 'charset', message: '한글·영문·숫자·밑줄만 쓸 수 있어요.' }
  }

  const key = value.toLowerCase()
  if (RESERVED.has(key)) {
    return { ok: false, reason: 'reserved', message: '사용할 수 없는 닉네임이에요.' }
  }

  return { ok: true, value, key }
}

export function assertNickname(input: string): { value: string; key: string } {
  const result = checkNickname(input)
  if (!result.ok) {
    throw new ApiError(result.reason === 'reserved' ? 'nickname_reserved' : 'invalid_nickname', result.message)
  }
  return { value: result.value, key: result.key }
}
