import { buildLegacyTheme } from "sanity";

/**
 * Tema do painel (/studio) com a identidade visual do site: paleta neutra quente
 * (marfim, grafite, bronze-taupe) e as fontes do site (Geist no texto). Sempre no modo
 * claro (ver app/studio/[[...tool]]/StudioClient.tsx, prop `scheme="light"`).
 *
 * Valores em hex (o Sanity calcula as variações a partir deles) equivalentes aos tokens OKLCH
 * de app/globals.css. As cores de estado são versões sóbrias, sem saturação forte.
 */
const brand = {
  forest: "#1a1816", // texto / quase preto quente
  moss: "#332f2c", // grafite (primário)
  clay: "#685846", // bronze-taupe (acento, foco)
  cream: "#fcfaf6", // fundo marfim
  mist: "#f1efeb", // névoa (barra superior)
  olive: "#625d55", // cinza quente
};

export const studioTheme = buildLegacyTheme({
  "--font-family-base":
    'var(--font-body), "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  "--font-family-monospace": 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',

  "--black": brand.forest,
  "--white": brand.cream,
  "--gray-base": brand.forest,
  "--gray": brand.olive,

  "--component-bg": brand.cream,
  "--component-text-color": brand.forest,

  "--brand-primary": brand.moss,
  "--default-button-color": brand.olive,
  "--default-button-primary-color": brand.moss,
  "--default-button-success-color": "#5f6f52",
  "--default-button-warning-color": "#9a7330",
  "--default-button-danger-color": "#9c4a3c",

  "--focus-color": brand.clay,

  "--main-navigation-color": brand.mist,
  "--main-navigation-color--inverted": brand.forest,

  "--state-info-color": brand.clay,
  "--state-success-color": "#5f6f52",
  "--state-warning-color": "#9a7330",
  "--state-danger-color": "#9c4a3c",
});
