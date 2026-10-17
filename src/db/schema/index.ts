import { sql } from "drizzle-orm";
import {
  boolean, check, index, integer, jsonb, pgTable, primaryKey, smallint, timestamp, uniqueIndex, uuid, varchar,
} from "drizzle-orm/pg-core";

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();

/** Responsáveis. A criança nunca tem conta própria. */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 254 }).notNull(),
  role: varchar("role", { length: 16 }).notNull().default("parent"),
  activeChildId: uuid("active_child_id"),
  narration: boolean("narration").notNull().default(true),
  reducedMotion: boolean("reduced_motion").notNull().default(false),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("users_email_idx").on(t.email)]);

/** Sessões: guardamos só o hash do token do cookie. */
export const sessions = pgTable("sessions", {
  tokenHash: varchar("token_hash", { length: 64 }).primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: createdAt(),
}, (t) => [index("sessions_user_idx").on(t.userId)]);

/** Links de acesso por e-mail (uso único, curta duração). */
export const loginTokens = pgTable("login_tokens", {
  tokenHash: varchar("token_hash", { length: 64 }).primaryKey(),
  email: varchar("email", { length: 254 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: createdAt(),
}, (t) => [index("login_tokens_email_idx").on(t.email)]);

/** Registro de tentativas para limitar pedidos de link (chave já anonimizada). */
export const authAttempts = pgTable("auth_attempts", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  key: varchar("key", { length: 80 }).notNull(),
  createdAt: createdAt(),
}, (t) => [index("auth_attempts_key_idx").on(t.key, t.createdAt)]);

/** Pedidos vindos do checkout externo, um por transação. */
export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  provider: varchar("provider", { length: 20 }).notNull(),
  transactionId: varchar("transaction_id", { length: 80 }).notNull(),
  buyerEmail: varchar("buyer_email", { length: 254 }).notNull(),
  productId: varchar("product_id", { length: 40 }),
  /** Produto interno (SKU) a que o pedido se refere, quando identificado. */
  sku: varchar("sku", { length: 40 }),
  /** Conta associada pela intenção de checkout (pode diferir do e-mail do comprador). */
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  /** Valor pago informado pelo provedor, em centavos (para conferir o preço exibido). */
  paidCents: integer("paid_cents"),
  status: varchar("status", { length: 24 }).notNull(),
  lastEventAt: timestamp("last_event_at", { withTimezone: true }).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("orders_provider_tx_idx").on(t.provider, t.transactionId), index("orders_email_idx").on(t.buyerEmail)]);

/** Direito de acesso ligado a um pedido (ou concedido manualmente). */
export const accessEntitlements = pgTable("access_entitlements", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 254 }).notNull(),
  /** Produto liberado. Cada produto tem a sua própria permissão. */
  sku: varchar("sku", { length: 40 }).notNull().default("pequenos_genios"),
  orderId: uuid("order_id").references(() => orders.id, { onDelete: "set null" }),
  source: varchar("source", { length: 20 }).notNull(),
  status: varchar("status", { length: 12 }).notNull(),
  grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  revokeReason: varchar("revoke_reason", { length: 40 }),
  /** Quando o responsável viu a mensagem "Novo universo desbloqueado!". */
  celebratedAt: timestamp("celebrated_at", { withTimezone: true }),
}, (t) => [index("entitlements_email_idx").on(t.email, t.sku), uniqueIndex("entitlements_order_idx").on(t.orderId)]);

/**
 * Produtos à venda (universos). O conteúdo fica no código; aqui ficam os dados comerciais editáveis no admin.
 * Novos universos entram com uma linha nova e um módulo de conteúdo com o mesmo SKU.
 */
export const products = pgTable("products", {
  sku: varchar("sku", { length: 40 }).primaryKey(),
  name: varchar("name", { length: 80 }).notNull(),
  tagline: varchar("tagline", { length: 160 }).notNull(),
  description: varchar("description", { length: 1200 }).notNull(),
  priceCents: integer("price_cents").notNull(),
  checkoutUrl: varchar("checkout_url", { length: 500 }),
  /** ID do produto na Wiapy, que liga a compra ao SKU. */
  wiapyProductId: varchar("wiapy_product_id", { length: 40 }),
  imageUrl: varchar("image_url", { length: 500 }),
  enabled: boolean("enabled").notNull().default(true),
  sortOrder: smallint("sort_order").notNull().default(0),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("products_wiapy_idx").on(t.wiapyProductId), check("products_price_check", sql`${t.priceCents} >= 0`)]);

/** Clique em "Desbloquear": liga o checkout externo à conta, sem guardar dados de pagamento. */
export const checkoutIntents = pgTable("checkout_intents", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sku: varchar("sku", { length: 40 }).notNull(),
  orderId: uuid("order_id").references(() => orders.id, { onDelete: "set null" }),
  createdAt: createdAt(),
}, (t) => [index("checkout_intents_user_idx").on(t.userId, t.sku), index("checkout_intents_sku_idx").on(t.sku, t.createdAt)]);

/** Eventos recebidos por webhook, para idempotência e auditoria mínima (sem payload bruto). */
export const webhookEvents = pgTable("webhook_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  provider: varchar("provider", { length: 20 }).notNull(),
  eventId: varchar("event_id", { length: 120 }).notNull(),
  eventType: varchar("event_type", { length: 60 }).notNull(),
  outcome: varchar("outcome", { length: 40 }).notNull(),
  receivedAt: timestamp("received_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("webhook_events_provider_event_idx").on(t.provider, t.eventId)]);

/** Perfil infantil: apenas apelido, idade e preferências. */
export const childProfiles = pgTable("child_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  parentUserId: uuid("parent_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  nickname: varchar("nickname", { length: 30 }).notNull(),
  age: smallint("age").notNull(),
  goals: jsonb("goals").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  timePreference: varchar("time_preference", { length: 8 }).notNull().default("livre"),
  color: smallint("color").notNull().default(0),
  journeyStartedAt: timestamp("journey_started_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  index("child_profiles_parent_idx").on(t.parentUserId),
  check("child_profiles_age_check", sql`${t.age} between 2 and 7`),
]);

export const activityCompletions = pgTable("activity_completions", {
  id: uuid("id").primaryKey().defaultRandom(),
  childId: uuid("child_id").notNull().references(() => childProfiles.id, { onDelete: "cascade" }),
  activitySlug: varchar("activity_slug", { length: 80 }).notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("completions_child_idx").on(t.childId, t.completedAt)]);

export const activityFavorites = pgTable("activity_favorites", {
  childId: uuid("child_id").notNull().references(() => childProfiles.id, { onDelete: "cascade" }),
  activitySlug: varchar("activity_slug", { length: 80 }).notNull(),
  createdAt: createdAt(),
}, (t) => [primaryKey({ columns: [t.childId, t.activitySlug] })]);

/** Progresso da jornada de 30 dias: concluído ou pulado, por dia. */
export const journeyProgress = pgTable("journey_progress", {
  childId: uuid("child_id").notNull().references(() => childProfiles.id, { onDelete: "cascade" }),
  track: varchar("track", { length: 16 }).notNull(),
  day: smallint("day").notNull(),
  status: varchar("status", { length: 10 }).notNull(),
  updatedAt: updatedAt(),
}, (t) => [primaryKey({ columns: [t.childId, t.track, t.day] }), check("journey_day_check", sql`${t.day} between 1 and 30`)]);

/** Progresso nos universos adicionais, separado do histórico do produto principal. */
export const universeProgress = pgTable("universe_progress", {
  childId: uuid("child_id").notNull().references(() => childProfiles.id, { onDelete: "cascade" }),
  sku: varchar("sku", { length: 40 }).notNull(),
  itemSlug: varchar("item_slug", { length: 80 }).notNull(),
  times: smallint("times").notNull().default(1),
  completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.childId, t.sku, t.itemSlug] })]);

export const pdfDownloads = pgTable("pdf_downloads", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  documentSlug: varchar("document_slug", { length: 80 }).notNull(),
  variant: varchar("variant", { length: 12 }).notNull(),
  createdAt: createdAt(),
}, (t) => [index("pdf_downloads_user_idx").on(t.userId)]);

export type User = typeof users.$inferSelect;
export type ChildProfile = typeof childProfiles.$inferSelect;
export type Product = typeof products.$inferSelect;
