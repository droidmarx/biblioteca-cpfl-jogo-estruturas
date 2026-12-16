import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Biblioteca CPFL e Jogo de Estruturas — SENAI",
  description:
    "Biblioteca dos manuais CPFL com busca por capítulos, perguntas com fontes citadas e jogo de treinamento de chaves, transformadores e estruturas. Created by Guilherme Ortiz · Turma 2026 · SENAI.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071026",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
