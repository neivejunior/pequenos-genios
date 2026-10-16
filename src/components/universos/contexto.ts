import type { Universo } from "@/content/universos";
import type { ContextoUniverso } from "@/components/atividade/player";

export const contextoDoUniverso = (u: Universo, nome: string): ContextoUniverso => ({ sku: u.sku, slug: u.slug, nome, cor: u.cor });
