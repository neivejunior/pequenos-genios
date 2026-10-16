import { sql } from "drizzle-orm";
import {
  boolean, check, index, integer, jsonb, pgTable, primaryKey, smallint, text, timestamp, uniqueIndex, uuid, varchar,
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
  status: varchar("status", { length: 24 }).notNull(),
  lastEventAt: timestamp("last_event_at", { withTimezone: true }).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("orders_provider_tx_idx").on(t.provider, t.transactionId), index("orders_email_idx").on(t.buyerEmail)]);

/** Direito de acesso ligado a um pedido (ou concedido manualmente). */
export const accessEntitlements = pgTable("access_entitlements", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 254 }).notNull(),
  orderId: uuid("order_id").references(() => orders.id, { onDelete: "set null" }),
  source: varchar("source", { length: 20 }).notNull(),
  status: varchar("status", { length: 12 }).notNull(),
  grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  revokeReason: varchar("revoke_reason", { length: 40 }),
}, (t) => [index("entitlements_email_idx").on(t.email), uniqueIndex("entitlements_order_idx").on(t.orderId)]);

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

export const pdfDownloads = pgTable("pdf_downloads", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  documentSlug: varchar("document_slug", { length: 80 }).notNull(),
  variant: varchar("variant", { length: 12 }).notNull(),
  createdAt: createdAt(),
}, (t) => [index("pdf_downloads_user_idx").on(t.userId)]);

export type User = typeof users.$inferSelect;
export type ChildProfile = typeof childProfiles.$inferSelect;
