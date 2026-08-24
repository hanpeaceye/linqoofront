import { createHmac, randomBytes } from 'node:crypto'

import { env } from '../env.js'
import { ApiError } from '../lib/errors.js'
import { logger } from '../lib/logger.js'
import type { Contact } from '../domain/contact.js'

export type SendOutcome = { providerMessageId?: string }

const codeText = (code: string, ttlSec: number) =>
  `[링쿠] 인증번호 ${code} 를 입력해주세요. (${Math.floor(ttlSec / 60)}분 내 유효)`

const codeHtml = (code: string, ttlSec: number) => `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo',sans-serif;max-width:420px;margin:0 auto;padding:32px 24px">
    <h1 style="font-size:20px;margin:0 0 8px">링쿠 인증번호</h1>
    <p style="color:#555;font-size:14px;margin:0 0 24px">아래 6자리를 입력하면 가입이 완료돼요.</p>
    <div style="font-size:32px;font-weight:700;letter-spacing:8px;text-align:center;padding:16px;background:#f4f2ff;border-radius:12px;color:#4c3bcf">${code}</div>
    <p style="color:#888;font-size:12px;margin:24px 0 0">${Math.floor(ttlSec / 60)}분 안에 입력해주세요. 본인이 요청하지 않았다면 이 메일을 무시하세요.</p>
  </div>
`

async function sendEmailViaResend(to: string, code: string, ttlSec: number): Promise<SendOutcome> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.email.resendApiKey}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.email.from,
      to: [to],
      subject: `[링쿠] 인증번호 ${code}`,
      text: codeText(code, ttlSec),
      html: codeHtml(code, ttlSec),
    }),
  })

  if (!response.ok) {
    const body = await response.text()
    logger.error('email.send.failed', { status: response.status, body: body.slice(0, 500) })
    throw new ApiError('send_failed', '인증번호를 보내지 못했어요. 잠시 뒤 다시 시도해주세요.')
  }

  const payload = (await response.json()) as { id?: string }
  return { providerMessageId: payload.id }
}

/**
 * 솔라피 v4 발송. HMAC-SHA256(date + salt) 서명 방식이며
 * SMS_SENDER_NUMBER 는 사전 등록된 발신번호여야 한다.
 */
async function sendSmsViaSolapi(to: string, code: string, ttlSec: number): Promise<SendOutcome> {
  const date = new Date().toISOString()
  const salt = randomBytes(16).toString('hex')
  const signature = createHmac('sha256', env.sms.solapiApiSecret).update(date + salt).digest('hex')

  const response = await fetch('https://api.solapi.com/messages/v4/send', {
    method: 'POST',
    headers: {
      authorization: `HMAC-SHA256 apiKey=${env.sms.solapiApiKey}, date=${date}, salt=${salt}, signature=${signature}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      message: { to, from: env.sms.senderNumber, text: codeText(code, ttlSec) },
    }),
  })

  if (!response.ok) {
    const body = await response.text()
    logger.error('sms.send.failed', { status: response.status, body: body.slice(0, 500) })
    throw new ApiError('send_failed', '인증번호를 보내지 못했어요. 잠시 뒤 다시 시도해주세요.')
  }

  const payload = (await response.json()) as { messageId?: string }
  return { providerMessageId: payload.messageId }
}

/** 발송 없이 서버 로그로만 코드를 흘린다. 로컬 개발 기본값. */
function sendToConsole(channel: 'email' | 'sms', masked: string, code: string): SendOutcome {
  logger.warn('message.console', { channel, to: masked, code })
  console.log(`\n  ▶ [${channel}] ${masked} 인증번호: ${code}\n`)
  return {}
}

export async function sendVerificationCode(
  contact: Contact,
  masked: string,
  code: string,
  ttlSec: number,
): Promise<SendOutcome> {
  if (contact.kind === 'email') {
    if (env.email.provider === 'resend' && env.email.resendApiKey) {
      return sendEmailViaResend(contact.value, code, ttlSec)
    }
    return sendToConsole('email', masked, code)
  }

  if (env.sms.provider === 'solapi' && env.sms.solapiApiKey && env.sms.senderNumber) {
    return sendSmsViaSolapi(contact.value, code, ttlSec)
  }
  return sendToConsole('sms', masked, code)
}

/** 지금 실제 발송이 일어나는 채널인지 (개발 코드 노출 여부 판단에 쓴다) */
export function isLiveChannel(kind: Contact['kind']): boolean {
  if (kind === 'email') return env.email.provider === 'resend' && Boolean(env.email.resendApiKey)
  return env.sms.provider === 'solapi' && Boolean(env.sms.solapiApiKey && env.sms.senderNumber)
}
