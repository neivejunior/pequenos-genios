import { sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createTestDatabase } from "@/test/db";

vi.mock("server-only", () => ({}));

describe("RLS", () => {
  let banco: Awaited<ReturnType<typeof createTestDatabase>>;
  beforeAll(async () => {
    banco = await createTestDatabase();
  });
  afterAll(() => banco.close());

  it("toda tabela pública tem RLS ligado (tranca a Data API do Supabase)", async () => {
    const { rows } = (await banco.db.execute(
      sql`SELECT c.relname AS nome, c.relrowsecurity AS rls
          FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE n.nspname = 'public' AND c.relkind = 'r'`,
    )) as unknown as { rows: { nome: string; rls: boolean }[] };
    expect(rows.length).toBeGreaterThan(10);
    expect(rows.filter((r) => !r.rls).map((r) => r.nome)).toEqual([]);
  });
});
