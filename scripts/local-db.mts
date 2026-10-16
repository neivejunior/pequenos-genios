// Prepares the embedded development database (.data/pglite) by applying the
// versioned SQL in ./drizzle. Does nothing when DATABASE_URL is configured:
// real databases are migrated explicitly with `pnpm db:migrate`.
import { mkdirSync } from "node:fs";
import nextEnv from "@next/env";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";

nextEnv.loadEnvConfig(process.cwd());

if (process.env.DATABASE_URL) {
  console.log("DATABASE_URL configurada: banco local embarcado não utilizado.");
  process.exit(0);
}

mkdirSync(".data", { recursive: true });
const client = new PGlite(".data/pglite");
await migrate(drizzle({ client }), { migrationsFolder: "./drizzle" });
await client.close();
console.log("Banco local pronto em .data/pglite");
