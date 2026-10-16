"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Enquanto um pagamento aguarda confirmação, confere de novo a cada 15 segundos (por até 10 minutos). */
export function AguardarConfirmacao() {
  const router = useRouter();
  useEffect(() => {
    let vezes = 0;
    const id = window.setInterval(() => {
      vezes += 1;
      if (vezes > 40) window.clearInterval(id);
      else router.refresh();
    }, 15_000);
    return () => window.clearInterval(id);
  }, [router]);
  return null;
}
