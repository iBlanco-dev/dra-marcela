import type { Metadata } from "next";
import { Suspense } from "react";

/**
 * Painel de gerenciamento (/painel). Fora do grupo (site): sem header/footer do site.
 * Tudo aqui depende da sessão (cookies), então o conteúdo fica dentro de <Suspense>
 * (regra do cacheComponents): a casca é estática e o resto vem por streaming.
 */
export const metadata: Metadata = {
  title: { default: "Painel — Dra. Marcela Verbena", template: "%s · Painel" },
  robots: { index: false, follow: false },
};

function Loading() {
  return (
    <div className="grid min-h-dvh place-items-center bg-cream" aria-busy="true">
      <span className="size-8 animate-spin rounded-full border-2 border-forest/15 border-t-forest/60" />
    </div>
  );
}

export default function PainelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-cream text-forest">
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </div>
  );
}
