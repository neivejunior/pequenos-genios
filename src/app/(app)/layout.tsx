import { ProvedorFamilia } from "@/components/contexto-familia";
import { Navegacao } from "@/components/navegacao";
import { SeletorCrianca } from "@/components/seletor-crianca";
import { contextoFamilia } from "@/server/contexto";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const { user, criancas, crianca: ativa } = await contextoFamilia();

  const lista = criancas.map((c) => ({ id: c.id, nickname: c.nickname, age: c.age }));
  return (
    <ProvedorFamilia valor={{ crianca: { id: ativa.id, nickname: ativa.nickname, age: ativa.age }, narracao: user.narration, movimentoReduzido: user.reducedMotion }}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-papel focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>
      <Navegacao />
      <div className="pb-28 md:pb-10 md:pl-56">
        <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 pt-4">
          <span className="titulo text-lg text-azul-forte md:invisible">Pequenos Gênios</span>
          <SeletorCrianca ativa={lista.find((c) => c.id === ativa.id)!} criancas={lista} />
        </header>
        <main id="conteudo" className="mx-auto max-w-5xl px-4 pt-4">{children}</main>
      </div>
    </ProvedorFamilia>
  );
}
