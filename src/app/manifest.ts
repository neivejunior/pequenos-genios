import type { MetadataRoute } from "next";

/** Permite instalar o app na tela inicial. Não há modo offline nesta versão. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pequenos Gênios",
    short_name: "Pequenos Gênios",
    description: "Grandes habilidades começam com pequenas descobertas.",
    lang: "pt-BR",
    start_url: "/inicio",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FFF9F0",
    theme_color: "#FFF9F0",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
