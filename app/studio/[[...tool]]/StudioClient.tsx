"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

/**
 * Carregado apenas no navegador por ./Studio.tsx (next/dynamic com ssr: false).
 * `scheme="light"`: sempre no modo claro, com o tema da marca (sanity/theme.ts), mesmo que o
 * computador esteja em modo escuro.
 */
export default function StudioClient() {
  return <NextStudio config={config} scheme="light" />;
}
