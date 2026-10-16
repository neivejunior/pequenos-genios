import "server-only";
import { z } from "zod";
import { databaseUrlSchema, logLevelSchema, parseEnv } from "./env-schema";

export function getDatabaseUrl() {
  return parseEnv("DATABASE_URL", process.env.DATABASE_URL, databaseUrlSchema);
}

export function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}

export function getLogLevel() {
  return parseEnv("LOG_LEVEL", process.env.LOG_LEVEL, logLevelSchema);
}

export function isProduction() {
  return process.env.NODE_ENV === "production";
}

export function getAppUrl() {
  const value = process.env.APP_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  return parseEnv("APP_URL", value, z.url()).replace(/\/$/, "");
}

const listSchema = z
  .string()
  .optional()
  .transform((value) => (value ?? "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean));

export function getAdminEmails() {
  return parseEnv("ADMIN_EMAILS", process.env.ADMIN_EMAILS, listSchema);
}

export function getHotmartProductIds() {
  return parseEnv("HOTMART_PRODUCT_IDS", process.env.HOTMART_PRODUCT_IDS, listSchema);
}

export function getHotmartHottok() {
  const value = process.env.HOTMART_HOTTOK;
  return value && value.length >= 8 ? value : null;
}

export function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  return apiKey && from ? { apiKey, from } : null;
}

/** Identificação de quem opera o produto, usada nos termos, na privacidade e na ajuda. */
export function getOperador() {
  return {
    nome: process.env.EMPRESA_NOME?.trim() || null,
    documento: process.env.EMPRESA_DOCUMENTO?.trim() || null,
    email: process.env.SUPPORT_EMAIL?.trim() || null,
  };
}
