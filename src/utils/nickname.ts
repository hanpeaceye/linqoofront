/**
 * 닉네임 규칙은 shared/rules 한 곳에만 있다 (서버와 공유).
 * 화면은 계속 이 경로로 가져다 쓴다.
 */
export {
  checkNickname,
  countGraphemes,
  nicknameKey,
  type NicknameCheck,
  type NicknameReason,
} from '@shared/rules/nickname'
