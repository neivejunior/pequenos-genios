import Link from "next/link";
import { requireAdmin } from "@/server/session";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin" className="titulo text-2xl text-azul-forte">Pequenos Gênios · Admin</Link>
        <Link href="/universos" className="font-bold text-azul-forte underline">Voltar ao app</Link>
      </header>
      <main id="conteudo">{children}</main>
    </div>
  );
}
