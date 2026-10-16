// Grants manual access to an e-mail (support cases, tests, gifts).
// Usage: pnpm acesso:conceder pessoa@exemplo.com [sku]   (sku padrão: pequenos_genios)
// Uses DATABASE_URL when set; otherwise the local embedded database.
import nextEnv from "@next/env";
import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { z } from "zod";
import { accessEntitlements } from "../src/db/schema";

nextEnv.loadEnvConfig(process.cwd());

const email = z.email().safeParse((process.argv[2] ?? "").trim().toLowerCase());
if (!email.success) {
  console.error("Informe um e-mail válido: pnpm acesso:conceder pessoa@exemplo.com");
  process.exit(1);
}

const sku = z.string().regex(/^[a-z0-9_]{2,40}$/).safeParse(process.argv[3] ?? "pequenos_genios");
if (!sku.success) {
  console.error("Produto inválido. Exemplos: pequenos_genios, pequenos_comunicadores, matematica_divertida, little_geniuses");
  process.exit(1);
}

const url = process.env.DATABASE_URL;
const pool = url ? new Pool({ connectionString: url, max: 1 }) : undefined;
const lite = url ? undefined : new PGlite(".data/pglite");
const db = pool ? drizzlePg({ client: pool }) : drizzlePglite({ client: lite! });

await db.insert(accessEntitlements).values({ email: email.data, sku: sku.data, source: "manual", status: "active" });
console.log(`Acesso a ${sku.data} liberado para ${email.data}.`);
await pool?.end();
await lite?.close();
