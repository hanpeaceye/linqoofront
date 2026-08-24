import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
  randomInt,
  scrypt as scryptCallback,
  timingSafeEqual,
} from 'node:crypto'
import { promisify } from 'node:util'

import { env } from '../env.js'

const scrypt = promisify(scryptCallback) as (
  password: string | Buffer,
  salt: string | Buffer,
  keylen: number,
) => Promise<Buffer>

/** 연락처 조회용 결정적 해시. 원문 대신 이 값으로만 인덱싱한다. */
export function contactHash(normalizedValue: string): string {
  return createHmac('sha256', env.contactHmacKey).update(normalizedValue).digest('hex')
}

/** 세션/인증 토큰처럼 원문을 서버가 다시 만들 필요 없는 값의 해시. */
export function tokenHash(token: string): string {
  return createHmac('sha256', env.contactHmacKey).update(token).digest('hex')
}

export function randomToken(bytes = 32): string {
  return randomBytes(bytes).toString('base64url')
}

export function randomNumericCode(length: number): string {
  let code = ''
  for (let i = 0; i < length; i += 1) code += randomInt(0, 10).toString()
  return code
}

/** 전화번호/이메일 원문을 복호화 가능한 형태로 저장한다. (고객 응대·법적 보관 목적) */
export function encryptContact(plaintext: string): string {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', env.contactEncKey, iv)
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  return `v1.${iv.toString('base64url')}.${tag.toString('base64url')}.${encrypted.toString('base64url')}`
}

export function decryptContact(ciphertext: string): string {
  const [version, iv, tag, payload] = ciphertext.split('.')
  if (version !== 'v1' || !iv || !tag || !payload) throw new Error('암호문 형식이 올바르지 않습니다.')
  const decipher = createDecipheriv('aes-256-gcm', env.contactEncKey, Buffer.from(iv, 'base64url'))
  decipher.setAuthTag(Buffer.from(tag, 'base64url'))
  return Buffer.concat([
    decipher.update(Buffer.from(payload, 'base64url')),
    decipher.final(),
  ]).toString('utf8')
}

/**
 * 인증번호는 6자리라 빠른 해시로 저장하면 유출 시 즉시 역산된다.
 * scrypt + 레코드별 salt + 전역 페퍼로 저장한다.
 */
export async function hashOtp(code: string, salt: string): Promise<string> {
  const derived = await scrypt(`${code}.${env.otpPepper.toString('base64')}`, salt, 32)
  return derived.toString('base64url')
}

export function newSalt(): string {
  return randomBytes(16).toString('base64url')
}

export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}
