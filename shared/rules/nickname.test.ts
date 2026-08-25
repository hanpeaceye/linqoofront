import { describe, expect, it } from 'vitest'

import { NICKNAME_MAX, checkNickname, countGraphemes, nicknameKey } from './nickname'

describe('checkNickname', () => {
  it('한글·영문·숫자·밑줄을 통과시킨다', () => {
    for (const value of ['민지', 'minji', 'min_ji9', '링쿠유저']) {
      expect(checkNickname(value).ok, value).toBe(true)
    }
  })

  it('앞뒤 공백은 다듬고, 값과 키를 함께 돌려준다', () => {
    const result = checkNickname('  Minji  ')
    expect(result).toEqual({ ok: true, value: 'Minji', key: 'minji' })
  })

  it('2자 미만은 거절한다', () => {
    expect(checkNickname('가')).toMatchObject({ ok: false, reason: 'too_short' })
  })

  it(`${NICKNAME_MAX}자를 넘으면 거절한다`, () => {
    expect(checkNickname('가'.repeat(NICKNAME_MAX + 1))).toMatchObject({
      ok: false,
      reason: 'too_long',
    })
  })

  it('자모 단독·공백·이모지는 거절한다', () => {
    for (const value of ['ㄱㄴ', '민 지', '민지🙂']) {
      expect(checkNickname(value), value).toMatchObject({ ok: false, reason: 'charset' })
    }
  })

  it('예약어는 대소문자와 무관하게 거절한다', () => {
    expect(checkNickname('Admin')).toMatchObject({ ok: false, reason: 'reserved' })
    expect(checkNickname('관리자')).toMatchObject({ ok: false, reason: 'reserved' })
  })
})

describe('countGraphemes', () => {
  it('서로게이트 페어를 1자로 센다', () => {
    expect(countGraphemes('🙂🙂')).toBe(2)
  })

  it('조합형 한글을 완성형과 같게 센다', () => {
    // NFD(ㅁ+ㅣ+ㄴ...) 로 들어와도 완성형 2자로 센다
    expect(countGraphemes('민지'.normalize('NFD'))).toBe(2)
  })
})

describe('nicknameKey', () => {
  it('대소문자·공백·정규화 차이를 같은 키로 모은다', () => {
    expect(nicknameKey(' Minji ')).toBe(nicknameKey('minji'))
    expect(nicknameKey('민지'.normalize('NFD'))).toBe(nicknameKey('민지'))
  })
})
