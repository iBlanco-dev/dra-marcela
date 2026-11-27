"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

/** Carregado apenas no navegador por ./Studio.tsx (next/dynamic com ssr: false). */
export default function StudioClient() {
  return <NextStudio config={config} />;
}
