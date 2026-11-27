import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Desativado de propósito: sem ele, slugs novos ou inexistentes renderizam por completo na
  // primeira visita (status 404 real, HTML completo para o Googlebot). Ver docs/PLANO.md.
  partialPrefetching: false,
  // URLs do site original não usam barra final.
  trailingSlash: false,
  images: {
    // Toda imagem é entregue em AVIF/WebP pelo next/image (requisito do projeto).
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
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
