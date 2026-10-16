import { Mascote } from "@/components/mascote";
import { BotaoLink } from "@/components/ui";

export default function NaoEncontrado() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 px-4 text-center">
      <Mascote expressao="lupa" className="w-36" decorativo />
      <h1 className="text-3xl">Não encontramos esta página</h1>
      <p className="text-tinta-suave">O endereço pode ter mudado. Vamos voltar para as descobertas?</p>
      <BotaoLink href="/" className="mt-2">Voltar ao início</BotaoLink>
    </main>
  );
}
