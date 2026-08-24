import { readFile, readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'

import { closeDb, query, withTransaction } from './pool.js'
import { logger } from '../lib/logger.js'

const migrationsDir = join(dirname(fileURLToPath(import.meta.url)), 'migrations')

export async function migrate(): Promise<string[]> {
  await query(`
    create table if not exists schema_migrations (
      id         uuid primary key,
      name       text not null unique,
      applied_at timestamptz not null default now()
    )
  `)

  const applied = new Set(
    (await query<{ name: string }>('select name from schema_migrations')).map((row) => row.name),
  )
  const files = (await readdir(migrationsDir)).filter((name) => name.endsWith('.sql')).sort()
  const executed: string[] = []

  for (const file of files) {
    if (applied.has(file)) continue
    const sql = await readFile(join(migrationsDir, file), 'utf8')
    await withTransaction(async (tx) => {
      await tx.query(sql)
      await tx.query('insert into schema_migrations (id, name) values ($1, $2)', [
        randomUUID(),
        file,
      ])
    })
    executed.push(file)
    logger.info('db.migrated', { file })
  }

  return executed
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url)
if (isDirectRun) {
  migrate()
    .then(async (executed) => {
      logger.info('db.migrate.done', { applied: executed.length })
      await closeDb()
    })
    .catch(async (error: unknown) => {
      logger.error('db.migrate.failed', { error: String(error) })
      await closeDb()
      process.exitCode = 1
    })
}
