"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";

export type CriancaCliente = { id: string; nickname: string; age: number };
type Contexto = { crianca: CriancaCliente; narracao: boolean; movimentoReduzido: boolean };

const Ctx = createContext<Contexto | null>(null);

/** Dados mínimos que os componentes de cliente precisam: criança ativa e preferências. */
export function ProvedorFamilia({ valor, children }: { valor: Contexto; children: ReactNode }) {
  useEffect(() => {
    if (valor.movimentoReduzido) document.documentElement.dataset.movimento = "reduzido";
    else delete document.documentElement.dataset.movimento;
  }, [valor.movimentoReduzido]);
  return <Ctx value={valor}>{children}</Ctx>;
}

export function useFamilia() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useFamilia fora do ProvedorFamilia");
  return v;
}
