import { env } from '../env.js'
import { logger } from '../lib/logger.js'

export type QueryResult<T> = { rows: T[] }

export type Queryable = {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<QueryResult<T>>
}

export type Database = Queryable & {
  transaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T>
  close(): Promise<void>
  driver: 'postgres' | 'pglite'
}

/**
 * DATABASE_URL 이 있으면 실제 Postgres, 없으면 파일 기반 임베디드 Postgres(PGlite)를 쓴다.
 * SQL은 양쪽이 동일하므로 운영 전환은 환경변수 하나로 끝난다.
 */
async function createDatabase(): Promise<Database> {
  if (env.databaseUrl) {
    const { Pool } = await import('pg')
    const pool = new Pool({
      connectionString: env.databaseUrl,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
      ssl: env.databaseUrl.includes('sslmode=disable') ? undefined : { rejectUnauthorized: false },
    })
    logger.info('db.connected', { driver: 'postgres' })
    return {
      driver: 'postgres',
      query: async (sql, params) => {
        const result = await pool.query(sql, params as unknown[])
        return { rows: result.rows }
      },
      transaction: async (fn) => {
        const client = await pool.connect()
        try {
          await client.query('BEGIN')
          const value = await fn({
            query: async (sql, params) => {
              const result = await client.query(sql, params as unknown[])
              return { rows: result.rows }
            },
          })
          await client.query('COMMIT')
          return value
        } catch (error) {
          await client.query('ROLLBACK')
          throw error
        } finally {
          client.release()
        }
      },
      close: () => pool.end(),
    }
  }

  const { PGlite } = await import('@electric-sql/pglite')
  const pglite = await PGlite.create(env.pgliteDir)
  logger.info('db.connected', { driver: 'pglite', dir: env.pgliteDir })
  const queryable: Queryable = {
    query: async (sql, params) => {
      const result = await pglite.query(sql, params as unknown[])
      return { rows: result.rows as never[] }
    },
  }
  return {
    driver: 'pglite',
    query: queryable.query,
    transaction: async (fn) => {
      // PGlite 는 단일 연결이라 직렬 실행이 보장된다.
      await pglite.exec('BEGIN')
      try {
        const value = await fn(queryable)
        await pglite.exec('COMMIT')
        return value
      } catch (error) {
        await pglite.exec('ROLLBACK')
        throw error
      }
    },
    close: () => pglite.close(),
  }
}

let instance: Promise<Database> | null = null

export function getDb(): Promise<Database> {
  instance ??= createDatabase()
  return instance
}

export async function query<T = Record<string, unknown>>(
  sql: string,
  params?: unknown[],
): Promise<T[]> {
  const db = await getDb()
  const result = await db.query<T>(sql, params)
  return result.rows
}

export async function queryOne<T = Record<string, unknown>>(
  sql: string,
  params?: unknown[],
): Promise<T | null> {
  const rows = await query<T>(sql, params)
  return rows[0] ?? null
}

export async function withTransaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T> {
  const db = await getDb()
  return db.transaction(fn)
}

export async function closeDb(): Promise<void> {
  if (!instance) return
  const db = await instance
  instance = null
  await db.close()
}
