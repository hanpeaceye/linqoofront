import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import type { ContentfulStatusCode } from 'hono/utils/http-status'

import { migrate } from './db/migrate.js'
import { closeDb } from './db/pool.js'
import { assertProductionReady, env } from './env.js'
import { ApiError } from './lib/errors.js'
import { logger } from './lib/logger.js'

/**
 * 서버 진입점.
 *
 * 지금은 부팅(설정 검증 → 마이그레이션 → 헬스체크)까지만 있고 인증 API 라우트는 비어 있다.
 * 도메인 규칙(domain/)·저장소(db/)·발송기(providers/)는 이미 있으니, 라우트를 추가할 때
 * 여기 app.route('/auth', authRoutes) 형태로 붙이면 된다.
 * 프론트는 그때까지 src/services/*.service.ts 의 목으로 동작한다.
 */
const app = new Hono()

app.use(
  '*',
  cors({
    origin: env.appOrigins,
    credentials: true,
  }),
)

app.get('/health', (c) => c.json({ ok: true, env: env.nodeEnv }))

app.onError((error, c) => {
  if (error instanceof ApiError) {
    logger.warn('api.error', { code: error.code, status: error.status })
    return c.json(
      { code: error.code, message: error.message, detail: error.detail },
      error.status as ContentfulStatusCode,
    )
  }
  logger.error('api.unhandled', { message: error.message })
  return c.json({ code: 'internal_error', message: '잠시 후 다시 시도해주세요.' }, 500)
})

async function main() {
  assertProductionReady()

  const applied = await migrate()
  logger.info('server.migrated', { count: applied.length })

  const server = serve({ fetch: app.fetch, port: env.port })
  logger.info('server.listening', { port: env.port })

  const shutdown = async () => {
    server.close()
    await closeDb()
    process.exit(0)
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

main().catch((error: unknown) => {
  logger.error('server.boot_failed', { message: error instanceof Error ? error.message : 'unknown' })
  process.exit(1)
})

export { app }
