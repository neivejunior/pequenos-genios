import { Mascote } from "@/components/mascote";

export default function Carregando() {
  return (
    <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-3" role="status">
      <Mascote expressao="pensando" className="w-28 animate-flutua" decorativo />
      <p className="font-bold text-tinta-suave">Preparando as descobertas...</p>
    </div>
  );
}
