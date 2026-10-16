import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { accessEntitlements, loginTokens } from "@/db/schema";
import { createTestDatabase } from "@/test/db";

vi.mock("server-only", () => ({}));

const { requestLoginLink, consumeLoginToken, findSessionUser, deleteSession } = await import("./auth");

let ctx: Awaited<ReturnType<typeof createTestDatabase>>;
const tokenFrom = (link?: string) => new URL(link!).searchParams.get("token")!;

beforeEach(async () => {
  vi.stubEnv("NODE_ENV", "test");
  vi.stubEnv("RESEND_API_KEY", "");
  vi.stubEnv("ADMIN_EMAILS", "admin@exemplo.com");
  vi.stubEnv("APP_URL", "http://localhost:3000");
  ctx = await createTestDatabase();
  await ctx.db.insert(accessEntitlements).values({ email: "mae@exemplo.com", source: "manual", status: "active" });
});
afterEach(async () => {
  await ctx.close();
  vi.unstubAllEnvs();
});

describe("acesso por link no e-mail", () => {
  it("cria um link para quem comprou e troca por uma sessão uma única vez", async () => {
    const r = await requestLoginLink("  MAE@exemplo.com ", "1.1.1.1");
    expect(r.status).toBe("sent");
    const token = tokenFrom(r.status === "sent" ? r.devLink : undefined);

    const first = await consumeLoginToken(token);
    expect(first?.sessionToken).toBeTruthy();
    expect(await consumeLoginToken(token)).toBeNull();

    const session = await findSessionUser(first!.sessionToken);
    expect(session.status).toBe("ok");
    if (session.status === "ok") expect(session.user).toMatchObject({ email: "mae@exemplo.com", role: "parent" });
  });

  it("responde igual para quem não comprou, sem criar link", async () => {
    const r = await requestLoginLink("estranho@exemplo.com", "1.1.1.1");
    expect(r).toEqual({ status: "sent" });
    expect(await ctx.db.select().from(loginTokens)).toHaveLength(0);
  });

  it("dá papel de administrador para e-mails configurados", async () => {
    const r = await requestLoginLink("admin@exemplo.com", "1.1.1.1");
    const s = await consumeLoginToken(tokenFrom(r.status === "sent" ? r.devLink : undefined));
    const session = await findSessionUser(s!.sessionToken);
    expect(session.status === "ok" && session.user.role).toBe("admin");
  });

  it("recusa link expirado", async () => {
    const r = await requestLoginLink("mae@exemplo.com", "1.1.1.1");
    await ctx.db.update(loginTokens).set({ expiresAt: new Date(Date.now() - 1000) }).where(eq(loginTokens.email, "mae@exemplo.com"));
    expect(await consumeLoginToken(tokenFrom(r.status === "sent" ? r.devLink : undefined))).toBeNull();
  });

  it("limita pedidos repetidos para o mesmo e-mail", async () => {
    for (let i = 0; i < 5; i++) expect((await requestLoginLink("mae@exemplo.com", `10.0.0.${i}`)).status).toBe("sent");
    expect((await requestLoginLink("mae@exemplo.com", "10.0.0.99")).status).toBe("rate_limited");
  });

  it("valida o formato do e-mail", async () => {
    expect((await requestLoginLink("não-é-email", "1.1.1.1")).status).toBe("invalid");
  });

  it("encerra o acesso quando a compra é revogada e no logout", async () => {
    const r = await requestLoginLink("mae@exemplo.com", "1.1.1.1");
    const s = await consumeLoginToken(tokenFrom(r.status === "sent" ? r.devLink : undefined));
    await ctx.db.update(accessEntitlements).set({ status: "revoked" }).where(eq(accessEntitlements.email, "mae@exemplo.com"));
    expect((await findSessionUser(s!.sessionToken)).status).toBe("revoked");

    await ctx.db.update(accessEntitlements).set({ status: "active" }).where(eq(accessEntitlements.email, "mae@exemplo.com"));
    await deleteSession(s!.sessionToken);
    expect((await findSessionUser(s!.sessionToken)).status).toBe("anonymous");
  });

  it("em produção sem e-mail configurado, não mostra o link na tela", async () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(await requestLoginLink("mae@exemplo.com", "1.1.1.1")).toEqual({ status: "unavailable" });
  });
});
