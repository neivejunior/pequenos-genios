import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { setTestDatabase, type Db } from "@/db";
import * as schema from "@/db/schema";

/**
 * Banco PostgreSQL embarcado (PGlite) em memória, com as migrations reais.
 * Testa SQL de verdade, sem credenciais e sem rede.
 */
export async function createTestDatabase() {
  const client = new PGlite();
  const db = drizzle({ client, schema });
  await migrate(db, { migrationsFolder: "./drizzle" });
  setTestDatabase(db as unknown as Db);
  return {
    db: db as unknown as Db,
    async close() {
      setTestDatabase(undefined);
      await client.close();
    },
  };
}
