import "server-only";
import { PGlite } from "@electric-sql/pglite";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { Pool } from "pg";
import { getDatabaseUrl, hasDatabaseUrl, isProduction } from "@/lib/env";
import { logger } from "@/lib/logger";
import * as schema from "./schema";

export type Db = NodePgDatabase<typeof schema>;

export const LOCAL_DB_DIR = ".data/pglite";

const globals = globalThis as typeof globalThis & {
  __appPostgresPool?: Pool;
  __appPglite?: PGlite;
  __appTestDb?: Db;
};
let cached: { client: Pool | PGlite; db: Db } | undefined;

/**
 * Single database entry point.
 * - With DATABASE_URL: bounded, lazy, reused `pg` pool (production path).
 * - Without it, outside production: embedded PGlite in .data/pglite, migrated
 *   by `pnpm db:local` (run automatically before `pnpm dev`).
 */
export function getDb(): Db {
  if (globals.__appTestDb) return globals.__appTestDb;
  if (!hasDatabaseUrl() && !isProduction()) return getLocalDb();

  let client = globals.__appPostgresPool;
  if (!client) {
    client = new Pool({
      connectionString: getDatabaseUrl(),
      max: 5,
      connectionTimeoutMillis: 5_000,
      idleTimeoutMillis: 30_000,
    });
    client.on("error", (error) => {
      logger.error({ code: (error as NodeJS.ErrnoException).code }, "Idle database connection failed");
    });
    globals.__appPostgresPool = client;
  }
  // Keep the pool through HMR, but rebuild the ORM when its schema module reloads.
  if (!cached || cached.client !== client) cached = { client, db: drizzle({ client, schema }) };
  return cached.db;
}

function getLocalDb(): Db {
  let client = globals.__appPglite;
  if (!client) {
    client = new PGlite(LOCAL_DB_DIR);
    globals.__appPglite = client;
  }
  if (!cached || cached.client !== client) {
    // The PGlite and node-postgres Drizzle databases expose the same query API.
    cached = { client, db: drizzlePglite({ client, schema }) as unknown as Db };
  }
  return cached.db;
}

/** Tests only: route every query to an isolated in-memory database. */
export function setTestDatabase(db: Db | undefined) {
  globals.__appTestDb = db;
}

// Use only for owned shutdown/tests, never after each request.
export async function closeDatabase() {
  const pool = globals.__appPostgresPool;
  const lite = globals.__appPglite;
  delete globals.__appPostgresPool;
  delete globals.__appPglite;
  cached = undefined;
  await pool?.end();
  await lite?.close();
}
