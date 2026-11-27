/**
 * Configuração da CLI do Sanity (`npx sanity <comando>`), lida a partir de .env.local.
 * Ex.: `npx sanity cors add https://www.seudominio.com.br --credentials`
 */
import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
  // O Studio é servido pelo próprio site em /studio; `sanity deploy` não é necessário.
});
