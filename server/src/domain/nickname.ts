import { checkNickname } from '../../../shared/rules/nickname.js'
import { ApiError } from '../lib/errors.js'

// 규칙 자체는 프론트와 공유한다 (shared/rules/nickname).
export {
  NICKNAME_MAX,
  NICKNAME_MIN,
  NICKNAME_PATTERN,
  RESERVED_NICKNAMES,
  checkNickname,
  countGraphemes,
  nicknameKey,
  type NicknameCheck,
} from '../../../shared/rules/nickname.js'

/** 규칙 위반을 API 오류로 바꾼다 (서버 전용). */
export function assertNickname(input: string): { value: string; key: string } {
  const result = checkNickname(input)
  if (!result.ok) {
    throw new ApiError(
      result.reason === 'reserved' ? 'nickname_reserved' : 'invalid_nickname',
      result.message,
    )
  }
  return { value: result.value, key: result.key }
}
