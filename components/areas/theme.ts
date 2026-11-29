/**
 * Identidade visual de cada área (redesign). Neutro (servidor e cliente).
 *
 * - `tone`: paleta do painel (mesmos nomes de tom do ImageSlot).
 * - `motif`: padrão SVG abstrato desenhado por <AreaMotif/> — dá a cada área (e aos artigos
 *   dela) uma "capa" própria sem depender de foto.
 * - `group`: agrupamento editorial do atlas /areas-de-atuacao.
 * - `hero`: foto sugerida para o hero de /areas/<slug> (catálogo: docs/redesign/imagens-conteudo.md).
 *
 * Áreas novas criadas no Sanity caem no FALLBACK_THEME (não quebram nada).
 */

export type AreaTone = "sand" | "champagne" | "graphite" | "olive" | "cocoa";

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

export const AREA_GROUPS: { id: AreaGroup; index: string; title: string; lead: string }[] = [
  {
    id: "metabolismo",
    index: "I",
    title: "Metabolismo e corpo",
    lead: "Peso, glicose, músculo e alimentação lidos como partes de um mesmo sistema.",
  },
  {
    id: "hormonios",
    index: "II",
    title: "Hormônios e fases da vida",
    lead: "Transições hormonais interpretadas dentro da história de cada mulher e de cada corpo.",
  },
  {
    id: "energia",
    index: "III",
    title: "Energia, recuperação e futuro",
    lead: "Sono, cansaço, intestino e prevenção — o que sustenta a capacidade de viver bem por mais tempo.",
  },
];

export const FALLBACK_THEME: AreaTheme = {
  tone: "graphite",
  motif: "curve",
  group: "energia",
  hero: {
    suggestion: "Mesa de estudo com caderno aberto e caneta dourada, luz lateral de janela, tons quentes.",
    alt: "Caderno de anotações clínicas aberto sobre a mesa do consultório",
  },
};

export const AREA_THEMES: Record<string, AreaTheme> = {
  "emagrecimento-e-saude-metabolica": {
    tone: "sand",
    motif: "descent",
    group: "metabolismo",
    hero: {
      suggestion:
        "Mãos de mulher (40+) amarrando o tênis sobre piso de madeira clara, luz natural da manhã, 50 mm, fundo desfocado.",
      alt: "Mulher amarrando o tênis antes de uma caminhada pela manhã",
    },
  },
  "menopausa-e-saude-da-mulher": {
    tone: "champagne",
    motif: "moon",
    group: "hormonios",
    hero: {
      suggestion:
        "Retrato sereno de mulher de 50 anos olhando pela janela, luz dourada de fim de tarde, roupas em tons areia, plano médio.",
      alt: "Mulher de cerca de 50 anos olhando pela janela em um fim de tarde",
    },
  },
  "composicao-corporal": {
    tone: "olive",
    motif: "strata",
    group: "metabolismo",
    hero: {
      suggestion:
        "Still life de tecidos dobrados em camadas (linho, lã, algodão) em tons areia e oliva, luz rasante lateral, macro 85 mm — metáfora das camadas do corpo.",
      alt: "Tecidos naturais dobrados em camadas sobrepostas, em tons de areia e oliva",
    },
  },
  "massa-muscular": {
    tone: "cocoa",
    motif: "fibers",
    group: "metabolismo",
    hero: {
      suggestion:
        "Mulher madura fazendo agachamento com halter em estúdio claro, luz lateral, foco nos braços e na postura, 35 mm.",
      alt: "Mulher madura fazendo exercício de força com halter em estúdio claro",
    },
  },
  "resistencia-insulinica": {
    tone: "sand",
    motif: "lattice",
    group: "metabolismo",
    hero: {
      suggestion:
        "Prato de cerâmica artesanal com legumes, grãos e azeite visto de cima, mesa de madeira, luz de janela, sem marcas.",
      alt: "Prato equilibrado com legumes e grãos sobre mesa de madeira",
    },
  },
  "saude-hormonal": {
    tone: "champagne",
    motif: "waves",
    group: "hormonios",
    hero: {
      suggestion:
        "Dra. Marcela analisando exames impressos à mesa do consultório, caneta na mão, luz lateral, enquadramento de ombro para cima.",
      alt: "Dra. Marcela Verbena analisando exames laboratoriais no consultório",
    },
  },
  tireoide: {
    tone: "olive",
    motif: "lobes",
    group: "hormonios",
    hero: {
      suggestion:
        "Detalhe do pescoço e colo de uma mulher com blusa de gola canoa, mão tocando levemente a base do pescoço, fundo areia, luz difusa.",
      alt: "Mulher tocando levemente a base do pescoço, região da tireoide",
    },
  },
  sono: {
    tone: "graphite",
    motif: "night",
    group: "energia",
    hero: {
      suggestion:
        "Quarto em penumbra com lençóis de linho amarrotados e abajur quente aceso, sem pessoas, 35 mm, tons cocoa.",
      alt: "Quarto em penumbra com cama de lençóis de linho e abajur aceso",
    },
  },
  fadiga: {
    tone: "cocoa",
    motif: "bars",
    group: "energia",
    hero: {
      suggestion:
        "Mulher sentada no sofá segurando uma xícara, olhar distante, luz fria de janela contrastando com interior quente, plano médio.",
      alt: "Mulher sentada no sofá segurando uma xícara, com expressão cansada",
    },
  },
  "libido-e-saude-feminina": {
    tone: "champagne",
    motif: "orbits",
    group: "hormonios",
    hero: {
      suggestion:
        "Duas mãos entrelaçadas sobre lençol claro, luz dourada suave, close sem rostos, tons champagne — discreto e elegante.",
      alt: "Mãos de um casal entrelaçadas sobre lençol claro",
    },
  },
  nutricao: {
    tone: "olive",
    motif: "seeds",
    group: "metabolismo",
    hero: {
      suggestion:
        "Feira com frutas, folhas e sementes em cestos de palha, luz da manhã, 50 mm, cores naturais sem saturação excessiva.",
      alt: "Frutas, folhas e sementes frescas em cestos de palha",
    },
  },
  longevidade: {
    tone: "sand",
    motif: "rings",
    group: "energia",
    hero: {
      suggestion:
        "Mulher de 60 anos caminhando em parque arborizado de Campinas ao amanhecer, plano aberto, luz contra, tons verdes e dourados.",
      alt: "Mulher de cerca de 60 anos caminhando em um parque arborizado ao amanhecer",
    },
  },
  "saude-intestinal-e-inflamacao": {
    tone: "cocoa",
    motif: "meander",
    group: "energia",
    hero: {
      suggestion:
        "Potes de vidro com alimentos fermentados (iogurte, kefir, vegetais) sobre bancada de pedra, luz lateral, still life.",
      alt: "Potes de vidro com alimentos fermentados sobre bancada de pedra",
    },
  },
};

export function areaTheme(slug: string | null | undefined): AreaTheme {
  return (slug && AREA_THEMES[slug]) || FALLBACK_THEME;
}

/** Fundos dos painéis: classes `.tone-<tom>` em app/motion.css (bloco Agente Conteúdo). */

/** Cor de traço/texto sobre cada tom (contraste AA para os rótulos). */
export const TONE_INK: Record<AreaTone, { text: string; stroke: string; dark: boolean }> = {
  sand: { text: "text-cocoa", stroke: "var(--cocoa)", dark: false },
  champagne: { text: "text-cocoa", stroke: "var(--cocoa)", dark: false },
  graphite: { text: "text-champagne", stroke: "var(--champagne)", dark: true },
  olive: { text: "text-bone", stroke: "var(--bone)", dark: true },
  cocoa: { text: "text-champagne", stroke: "var(--champagne)", dark: true },
};
