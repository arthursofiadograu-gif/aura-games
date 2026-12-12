
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA GAMES | Sua próxima partida começa aqui",
  description: "Entre no universo AURA GAMES e dispute grandes partidas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
      }
