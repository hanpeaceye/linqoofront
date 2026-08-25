import { describe, expect, it } from 'vitest'

import { maskContact, normalizeContact, normalizeEmail, normalizePhone } from './contact'

describe('normalizePhone', () => {
  it('표기가 달라도 같은 번호로 모은다', () => {
    for (const input of ['010-1234-5678', '01012345678', '+82 10 1234 5678', '82 10-1234-5678']) {
      expect(normalizePhone(input), input).toBe('01012345678')
    }
  })

  it('휴대폰이 아닌 번호는 거절한다', () => {
    for (const input of ['02-123-4567', '0101234', '00012345678', '']) {
      expect(normalizePhone(input), input).toBeNull()
    }
  })
})

describe('normalizeEmail', () => {
  it('대소문자·공백을 정리한다', () => {
    expect(normalizeEmail('  Minji@Linkoo.APP ')).toBe('minji@linkoo.app')
  })

  it('형식이 아니거나 254자를 넘으면 거절한다', () => {
    expect(normalizeEmail('minji@linkoo')).toBeNull()
    expect(normalizeEmail('minji linkoo.app')).toBeNull()
    expect(normalizeEmail(`${'a'.repeat(250)}@linkoo.app`)).toBeNull()
  })
})

describe('normalizeContact', () => {
  it('종류에 맞는 정규화 결과를 돌려준다', () => {
    expect(normalizeContact('phone', '010-1234-5678')).toEqual({
      kind: 'phone',
      value: '01012345678',
    })
    expect(normalizeContact('email', 'A@b.co')).toEqual({ kind: 'email', value: 'a@b.co' })
    expect(normalizeContact('phone', 'nope')).toBeNull()
  })
})

describe('maskContact', () => {
  it('휴대폰은 가운데를 가린다', () => {
    expect(maskContact({ kind: 'phone', value: '01012345678' })).toBe('010-****-5678')
  })

  it('이메일은 앞 두 글자만 남긴다', () => {
    expect(maskContact({ kind: 'email', value: 'minji@linkoo.app' })).toBe('mi***@linkoo.app')
  })

  it('아이디가 한 글자여도 최소 한 개는 가린다', () => {
    expect(maskContact({ kind: 'email', value: 'm@linkoo.app' })).toBe('m*@linkoo.app')
  })
})
