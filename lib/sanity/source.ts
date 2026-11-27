import "server-only";
import type { Area, Article, ArticleSummary } from "@/lib/content/types";

/**
 * STUB — será implementado pelo agente E (Sanity). Deve devolver os mesmos formatos
 * de lib/content/types.ts usando GROQ. Só é carregado quando
 * NEXT_PUBLIC_SANITY_PROJECT_ID estiver definido.
 */
export const sanitySource = {
  async getAreas(): Promise<Area[]> {
    throw new Error("Sanity source not implemented yet");
  },
  async getArticleSummaries(): Promise<ArticleSummary[]> {
    throw new Error("Sanity source not implemented yet");
  },
  async getArticle(_slug: string): Promise<Article | null> {
    throw new Error("Sanity source not implemented yet");
  },
};
