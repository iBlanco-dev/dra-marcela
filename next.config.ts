import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Só afeta `next dev`: permite abrir o servidor de desenvolvimento por IP da rede local
  // (celular etc.). Sem isso o JS não hidrata e as seções com [data-reveal] ficam em branco.
  allowedDevOrigins: ["192.168.*.*"],
  // Desativado de propósito: sem ele, slugs novos ou inexistentes renderizam por completo na
  // primeira visita (status 404 real, HTML completo para o Googlebot). Ver docs/PLANO.md.
  partialPrefetching: false,
  // Painel (/painel): imagens enviadas pelas Server Actions. O navegador reduz antes de enviar
  // (components/painel/image-upload.ts); 4 MB fica abaixo do limite das funções da Vercel (4,5 MB).
  experimental: {
    serverActions: { bodySizeLimit: "4mb" },
  },
  // URLs do site original não usam barra final.
  trailingSlash: false,
  images: {
    // Toda imagem é entregue em AVIF/WebP pelo next/image (requisito do projeto).
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  // Ambientes de prévia/homologação (SITE_NOINDEX=1): nada indexável, para não competir com o
  // site oficial por conteúdo duplicado. Em produção no domínio próprio, não definir a variável.
  async headers() {
    if (process.env.SITE_NOINDEX !== "1") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
