import { randomBytes } from 'node:crypto'

/**
 * 서버 설정. 운영에서는 모든 시크릿을 환경변수로 주입한다.
 * 개발 편의를 위해 시크릿이 없으면 프로세스 시작 시 임시 키를 생성하지만,
 * NODE_ENV=production 에서는 없으면 부팅을 거부한다(재시작 시 세션/연락처 해독 불가 방지).
 */
const nodeEnv = process.env.NODE_ENV ?? 'development'
const isProduction = nodeEnv === 'production'

function required(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`환경변수 ${name} 가 필요합니다.`)
  return value
}

function secret(name: string, bytes: number): Buffer {
  const raw = process.env[name]
  if (!raw) {
    if (isProduction) throw new Error(`환경변수 ${name} 가 필요합니다. (base64, ${bytes}바이트)`)
    // 개발 전용 임시 키: 재시작하면 기존 세션/암호문은 무효가 된다.
    return randomBytes(bytes)
  }
  const key = Buffer.from(raw, 'base64')
  if (key.length !== bytes) {
    throw new Error(`환경변수 ${name} 는 base64로 인코딩된 ${bytes}바이트여야 합니다. (현재 ${key.length}바이트)`)
  }
  return key
}

function int(name: string, fallback: number): number {
  const raw = process.env[name]
  if (!raw) return fallback
  const parsed = Number.parseInt(raw, 10)
  return Number.isFinite(parsed) ? parsed : fallback
}

function list(name: string, fallback: string[]): string[] {
  const raw = process.env[name]
  if (!raw) return fallback
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

export const env = {
  nodeEnv,
  isProduction,
  port: int('PORT', 4000),

  /** 비어 있으면 로컬 임베디드 Postgres(PGlite)를 쓴다. 운영에서는 반드시 지정. */
  databaseUrl: process.env.DATABASE_URL ?? '',
  pgliteDir: process.env.PGLITE_DIR ?? '.data/pg',

  /** 연락처 조회용 HMAC 키 / 저장용 AES-256-GCM 키 */
  contactHmacKey: secret('CONTACT_HMAC_KEY', 32),
  contactEncKey: secret('CONTACT_ENC_KEY', 32),
  /** 인증번호 해시에 섞는 페퍼 (DB만 털려도 오프라인 대입이 불가하도록) */
  otpPepper: secret('OTP_PEPPER', 32),

  /** 브라우저에서 쿠키를 주고받을 오리진 목록 (CORS + CSRF 오리진 검사) */
  appOrigins: list('APP_ORIGINS', ['http://localhost:5173', 'http://127.0.0.1:5173']),
  cookieName: process.env.SESSION_COOKIE_NAME ?? 'linkoo_session',
  cookieDomain: process.env.SESSION_COOKIE_DOMAIN ?? '',
  sessionTtlDays: int('SESSION_TTL_DAYS', 30),

  otp: {
    length: 6,
    ttlSec: int('OTP_TTL_SEC', 300),
    resendCooldownSec: int('OTP_RESEND_COOLDOWN_SEC', 60),
    maxAttempts: int('OTP_MAX_ATTEMPTS', 5),
    /** 인증 통과 증명 토큰의 수명 (닉네임·성별 입력에 걸리는 시간) */
    verifyTokenTtlSec: int('VERIFY_TOKEN_TTL_SEC', 900),
  },

  rateLimit: {
    startPerContactPerHour: int('RL_START_PER_CONTACT_HOUR', 5),
    startPerIpPerHour: int('RL_START_PER_IP_HOUR', 20),
    confirmPerIpPerHour: int('RL_CONFIRM_PER_IP_HOUR', 30),
    signupPerIpPerHour: int('RL_SIGNUP_PER_IP_HOUR', 10),
    nicknamePerIpPerMinute: int('RL_NICKNAME_PER_IP_MIN', 60),
  },

  email: {
    provider: (process.env.EMAIL_PROVIDER ?? 'console') as 'console' | 'resend',
    from: process.env.MAIL_FROM ?? 'Linkoo <onboarding@resend.dev>',
    resendApiKey: process.env.RESEND_API_KEY ?? '',
  },
  sms: {
    provider: (process.env.SMS_PROVIDER ?? 'console') as 'console' | 'solapi',
    solapiApiKey: process.env.SOLAPI_API_KEY ?? '',
    solapiApiSecret: process.env.SOLAPI_API_SECRET ?? '',
    /** 사전 등록된 발신번호 */
    senderNumber: process.env.SMS_SENDER_NUMBER ?? '',
  },

  terms: {
    service: process.env.TERMS_SERVICE_VERSION ?? '2026-08-24',
    privacy: process.env.TERMS_PRIVACY_VERSION ?? '2026-08-24',
  },
} as const

export function assertProductionReady() {
  if (!isProduction) return
  required('DATABASE_URL')
  required('APP_ORIGINS')
  if (env.email.provider === 'resend') required('RESEND_API_KEY')
  if (env.sms.provider === 'solapi') {
    required('SOLAPI_API_KEY')
    required('SOLAPI_API_SECRET')
    required('SMS_SENDER_NUMBER')
  }
}

/** 개발 모드에서만 인증번호를 응답으로 흘려준다. */
export const exposeDevCode = !isProduction
