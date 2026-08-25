/**
 * 닉네임 규칙 — 프론트와 서버가 같은 파일을 본다.
 * 어느 한쪽에만 고치면 화면은 통과시키고 서버는 거절하는(또는 그 반대) 상황이 생긴다.
 * 외부 의존 없이 순수하게 유지한다 (브라우저·Node 양쪽에서 그대로 돌아야 한다).
 */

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

export type NicknameReason = 'too_short' | 'too_long' | 'charset' | 'reserved'

export type NicknameCheck =
  | { ok: true; value: string; key: string }
  | { ok: false; reason: NicknameReason; message: string }

/** 서로게이트 페어(이모지 등)를 1자로 세기 위해 코드포인트 기준으로 센다. */
export function countGraphemes(value: string): number {
  return [...value.normalize('NFC')].length
}

export const nicknameKey = (value: string) => value.trim().normalize('NFC').toLowerCase()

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
