import { redirect } from "next/navigation";
import { getSession } from "@/server/session";

export default async function Home() {
  const session = await getSession();
  if (session.status === "revoked") redirect("/acesso-encerrado");
  redirect(session.status === "ok" ? "/inicio" : "/entrar");
}
