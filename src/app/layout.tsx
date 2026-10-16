import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const nunito = localFont({
  variable: "--font-nunito",
  display: "swap",
  src: [
    { path: "../fonts/nunito-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/nunito-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/nunito-latin-700-normal.woff2", weight: "700" },
    { path: "../fonts/nunito-latin-800-normal.woff2", weight: "800" },
  ],
});

const fredoka = localFont({
  variable: "--font-fredoka",
  display: "swap",
  src: [
    { path: "../fonts/fredoka-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/fredoka-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/fredoka-latin-700-normal.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: { default: "Pequenos Gênios", template: "%s · Pequenos Gênios" },
  description: "Grandes habilidades começam com pequenas descobertas. Atividades e brincadeiras para crianças de 2 a 7 anos.",
  applicationName: "Pequenos Gênios",
  appleWebApp: { capable: true, title: "Pequenos Gênios", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#FFF9F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${nunito.variable} ${fredoka.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
