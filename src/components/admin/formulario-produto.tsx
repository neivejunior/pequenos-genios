"use client";

import { useActionState } from "react";
import { salvarProduto, type EstadoFormProduto } from "@/app/acoes/admin";
import { Botao } from "@/components/ui";

type Valores = { name: string; tagline: string; description: string; preco: string; checkoutUrl: string; hotmartProductId: string; imageUrl: string; enabled: boolean };

const campo = "mt-1 block min-h-12 w-full rounded-peca border-2 border-linha bg-papel px-4 outline-none focus:border-azul";

export function FormularioProduto({ sku, valores }: { sku: string; valores: Valores }) {
  const [estado, acao, salvando] = useActionState<EstadoFormProduto, FormData>(salvarProduto.bind(null, sku), {});
  return (
    <form action={acao} className="space-y-4">
      <label className="block font-bold">Nome<input name="name" defaultValue={valores.name} required maxLength={80} className={campo} /></label>
      <label className="block font-bold">Frase curta (aparece no card)<input name="tagline" defaultValue={valores.tagline} required maxLength={160} className={campo} /></label>
      <label className="block font-bold">Descrição<textarea name="description" defaultValue={valores.description} required maxLength={1200} rows={4} className={`${campo} py-3`} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-bold">Preço exibido (R$)<input name="preco" defaultValue={valores.preco} required inputMode="decimal" className={campo} /></label>
        <label className="block font-bold">ID do produto na Hotmart<input name="hotmartProductId" defaultValue={valores.hotmartProductId} inputMode="numeric" className={campo} /></label>
      </div>
      <label className="block font-bold">Link do checkout (https)<input name="checkoutUrl" type="url" defaultValue={valores.checkoutUrl} placeholder="https://pay.hotmart.com/..." className={campo} /></label>
      <label className="block font-bold">Imagem do card (https, opcional)<input name="imageUrl" type="url" defaultValue={valores.imageUrl} placeholder="Sem imagem, usamos a ilustração do Gênio" className={campo} /></label>
      <label className="flex min-h-12 items-center gap-3 font-bold"><input name="enabled" type="checkbox" defaultChecked={valores.enabled} className="size-6" /> Publicado (aparece para quem ainda não comprou)</label>
      {estado.erro && <p role="alert" className="font-bold text-coral-forte">{estado.erro}</p>}
      {estado.ok && <p role="status" className="font-bold text-verde-forte">Produto salvo.</p>}
      <Botao type="submit" tamanho="lg" disabled={salvando}>Salvar produto</Botao>
    </form>
  );
}
