"use client";

import dynamic from "next/dynamic";
import { sanityConfigured } from "@/lib/sanity/env";

/**
 * O Studio é 100% client-side. Com `ssr: false` o pacote `sanity` nem é avaliado no
 * servidor: no prerender (cacheComponents) o HTML estático é só o contêiner vazio,
 * e o Studio carrega no navegador (chunk separado, fora do bundle do site).
 */
const StudioClient = dynamic(() => import("./StudioClient"), {
  ssr: false,
  loading: () => <div id="sanity" style={{ height: "100dvh" }} />,
});

export function Studio() {
  if (!sanityConfigured) {
    return (
      <main style={{ maxWidth: 640, margin: "15vh auto", padding: 24, fontFamily: "system-ui, sans-serif" }}>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>Painel ainda não configurado</h1>
        <p style={{ lineHeight: 1.6 }}>
          Defina <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (e as demais variáveis do Sanity) no
          ambiente e publique novamente. Passo a passo em <code>docs/SANITY.md</code>.
        </p>
      </main>
    );
  }
  return <StudioClient />;
}
