type Level = 'debug' | 'info' | 'warn' | 'error'

const ORDER: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 }
const minLevel: Level = (process.env.LOG_LEVEL as Level) ?? 'info'

/**
 * 개인정보(전화번호/이메일 원문, 인증번호, 세션 토큰)는 절대 로그에 넣지 않는다.
 * 추적이 필요하면 contactHash 앞 8자리 같은 파생값만 남긴다.
 */
function write(level: Level, message: string, fields: Record<string, unknown> = {}) {
  if (ORDER[level] < ORDER[minLevel]) return
  const line = { level, msg: message, at: new Date().toISOString(), ...fields }
  const serialized = JSON.stringify(line)
  if (level === 'error') console.error(serialized)
  else if (level === 'warn') console.warn(serialized)
  else console.log(serialized)
}

export const logger = {
  debug: (message: string, fields?: Record<string, unknown>) => write('debug', message, fields),
  info: (message: string, fields?: Record<string, unknown>) => write('info', message, fields),
  warn: (message: string, fields?: Record<string, unknown>) => write('warn', message, fields),
  error: (message: string, fields?: Record<string, unknown>) => write('error', message, fields),
}

export const traceId = (hash: string) => hash.slice(0, 8)
