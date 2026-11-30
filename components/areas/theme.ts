/**
 * Identidade visual de cada área (redesign v2 — "Clínica de longevidade"). Neutro (servidor e cliente).
 *
 * - `tone`: superfície do painel (classes `.tone-<tom>` no bloco "Agente Conteúdo v2" de app/v2.css).
 * - `motif`: composição abstrata (manchas suaves, anéis, cápsulas) desenhada por <AreaMotif/> — dá a
 *   cada área (e aos artigos dela) uma "capa" própria sem depender de foto.
 * - `group`: eixo editorial exibido como pílula no atlas /areas-de-atuacao.
 * - `hero`: foto sugerida para o hero de /areas/<slug> (catálogo: docs/redesign/imagens-conteudo.md).
 *
 * Áreas novas criadas no Sanity caem no FALLBACK_THEME (não quebram nada).
 */

export type AreaTone = "cream" | "sage" | "moss" | "forest" | "clay" | "blush";

export type AreaMotifName =
  | "curve"
  | "descent"
  | "moon"
  | "strata"
  | "fibers"
  | "lattice"
  | "waves"
  | "lobes"
  | "night"
  | "bars"
  | "orbits"
  | "seeds"
  | "rings"
  | "meander";

export type AreaGroup = "metabolismo" | "hormonios" | "energia";

export type AreaTheme = {
  tone: AreaTone;
  motif: AreaMotifName;
  group: AreaGroup;
  hero: { suggestion: string; alt: string };
};

export const AREA_GROUPS: { id: AreaGroup; title: string; lead: string }[] = [
  {
    id: "metabolismo",
    title: "Metabolismo e corpo",
    lead: "Peso, glicose, músculo e alimentação lidos como partes de um mesmo sistema.",
  },
  {
    id: "hormonios",
    title: "Hormônios e fases da vida",
    lead: "Transições hormonais interpretadas dentro da história de cada mulher e de cada corpo.",
  },
  {
    id: "energia",
    title: "Energia, recuperação e futuro",
    lead: "Sono, cansaço, intestino e prevenção — o que sustenta a capacidade de viver bem por mais tempo.",
  },
];

export const GROUP_TITLE: Record<AreaGroup, string> = Object.fromEntries(
  AREA_GROUPS.map((g) => [g.id, g.title]),
) as Record<AreaGroup, string>;

export const FALLBACK_THEME: AreaTheme = {
  tone: "forest",
  motif: "curve",
  group: "energia",
  hero: {
    suggestion: "Mesa clara do consultório com caderno aberto e um ramo verde, luz lateral de janela, tons creme e musgo.",
    alt: "Caderno de anotações clínicas aberto sobre a mesa do consultório",
  },
};

export const AREA_THEMES: Record<string, AreaTheme> = {
  "emagrecimento-e-saude-metabolica": {
    tone: "clay",
    motif: "descent",
    group: "metabolismo",
    hero: {
      suggestion:
        "Mãos de mulher (40+) amarrando o tênis sobre piso de madeira clara, luz natural da manhã, 50 mm, fundo desfocado em tons creme e terracota.",
      alt: "Mulher amarrando o tênis antes de uma caminhada pela manhã",
    },
  },
  "menopausa-e-saude-da-mulher": {
    tone: "blush",
    motif: "moon",
    group: "hormonios",
    hero: {
      suggestion:
        "Retrato sereno de mulher de 50 anos olhando pela janela, luz quente de fim de tarde, roupas em tons rosados e creme, plano médio.",
      alt: "Mulher olhando pela janela em um fim de tarde, com expressão serena",
    },
  },
  "composicao-corporal": {
    tone: "sage",
    motif: "strata",
    group: "metabolismo",
    hero: {
      suggestion:
        "Still life de tecidos dobrados em camadas (linho, lã, algodão) em tons sálvia e creme, luz rasante lateral, macro 85 mm — metáfora das camadas do corpo.",
      alt: "Tecidos naturais dobrados em camadas sobrepostas, em tons de sálvia e creme",
    },
  },
  "massa-muscular": {
    tone: "moss",
    motif: "fibers",
    group: "metabolismo",
    hero: {
      suggestion:
        "Mulher fazendo agachamento com halter em estúdio claro com plantas, luz lateral, foco nos braços e na postura, 35 mm.",
      alt: "Mulher fazendo agachamento com halter em estúdio claro",
    },
  },
  "resistencia-insulinica": {
    tone: "cream",
    motif: "lattice",
    group: "metabolismo",
    hero: {
      suggestion:
        "Prato de cerâmica artesanal com legumes, grãos e azeite visto de cima, mesa de madeira clara, luz de janela, sem marcas.",
      alt: "Prato equilibrado com legumes e grãos sobre mesa de madeira",
    },
  },
  "saude-hormonal": {
    tone: "forest",
    motif: "waves",
    group: "hormonios",
    hero: {
      suggestion:
        "Dra. Marcela analisando exames impressos à mesa do consultório, caneta na mão, luz lateral, enquadramento de ombro para cima.",
      alt: "Dra. Marcela Verbena analisando exames laboratoriais no consultório",
    },
  },
  tireoide: {
    tone: "sage",
    motif: "lobes",
    group: "hormonios",
    hero: {
      suggestion:
        "Detalhe do pescoço e colo de uma mulher com blusa de gola canoa, mão tocando levemente a base do pescoço, fundo sálvia, luz difusa.",
      alt: "Mulher tocando levemente a base do pescoço, região da tireoide",
    },
  },
  sono: {
    tone: "forest",
    motif: "night",
    group: "energia",
    hero: {
      suggestion:
        "Quarto em penumbra com lençóis de linho amarrotados e abajur quente aceso, sem pessoas, 35 mm, verde profundo e luz âmbar.",
      alt: "Quarto em penumbra com cama de lençóis de linho e abajur aceso",
    },
  },
  fadiga: {
    tone: "clay",
    motif: "bars",
    group: "energia",
    hero: {
      suggestion:
        "Mulher sentada no sofá segurando uma xícara, olhar distante, luz fria de janela contrastando com interior quente, plano médio.",
      alt: "Mulher sentada no sofá segurando uma xícara, em um momento de pausa",
    },
  },
  "libido-e-saude-feminina": {
    tone: "blush",
    motif: "orbits",
    group: "hormonios",
    hero: {
      suggestion:
        "Duas mãos entrelaçadas sobre lençol claro, luz suave e quente, close sem rostos, tons rosados — discreto e elegante.",
      alt: "Mãos de um casal entrelaçadas sobre lençol claro",
    },
  },
  nutricao: {
    tone: "cream",
    motif: "seeds",
    group: "metabolismo",
    hero: {
      suggestion:
        "Feira com frutas, folhas e sementes em cestos de palha, luz da manhã, 50 mm, cores naturais sem saturação excessiva.",
      alt: "Frutas, folhas e sementes frescas em cestos de palha",
    },
  },
  longevidade: {
    tone: "moss",
    motif: "rings",
    group: "energia",
    hero: {
      suggestion:
        "Mulher de 60 anos caminhando em parque arborizado de Campinas ao amanhecer, plano aberto, luz contra, tons verdes e quentes.",
      alt: "Mulher caminhando em um parque arborizado ao amanhecer",
    },
  },
  "saude-intestinal-e-inflamacao": {
    tone: "cream",
    motif: "meander",
    group: "energia",
    hero: {
      suggestion:
        "Potes de vidro com alimentos fermentados (iogurte, kefir, vegetais) sobre bancada de pedra clara, luz lateral, still life.",
      alt: "Potes de vidro com alimentos fermentados sobre bancada de pedra",
    },
  },
};

export function areaTheme(slug: string | null | undefined): AreaTheme {
  return (slug && AREA_THEMES[slug]) || FALLBACK_THEME;
}

/**
 * Cor de texto sobre cada tom (contraste AA verificado para texto corrido):
 * creme/sálvia/blush/terracota → verde-floresta; musgo/floresta → creme.
 * `muted`: texto secundário (resumos) ainda ≥ 4.5:1.
 */
export const TONE_INK: Record<AreaTone, { text: string; muted: string; dark: boolean }> = {
  cream: { text: "text-forest", muted: "text-forest/75", dark: false },
  sage: { text: "text-forest", muted: "text-forest/80", dark: false },
  blush: { text: "text-forest", muted: "text-forest/80", dark: false },
  clay: { text: "text-forest", muted: "text-forest/90", dark: false },
  moss: { text: "text-cream", muted: "text-cream/80", dark: true },
  forest: { text: "text-cream", muted: "text-cream/75", dark: true },
};

/** Tom equivalente do <ImageSlot/> (que não tem "forest"). */
export function slotTone(tone: AreaTone): "cream" | "sage" | "moss" | "clay" | "blush" {
  return tone === "forest" ? "moss" : tone;
}
