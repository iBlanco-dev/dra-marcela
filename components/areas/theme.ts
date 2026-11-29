/**
 * Identidade visual de cada área (redesign v3 — família visual Relive Med Clinic). Neutro (servidor e cliente).
 *
 * - `tone`: superfície quente e neutra do "visual" do card (classes `.tone-<tom>` no bloco
 *   "Agente Conteúdo v3" de app/v2.css): creme, linho, taupe-claro ou carvão. Sem cores saturadas.
 * - `motif`: desenho de linha fina monocromático (<AreaMotif/>) — o equivalente leve da "foto no topo"
 *   dos cards do catálogo Relive, sem depender de produção de imagem.
 * - `group`: eixo editorial (pílulas de filtro do catálogo /areas-de-atuacao).
 * - `hero`: foto sugerida para o hero de /areas/<slug> (catálogo: docs/redesign/imagens-conteudo.md).
 *
 * Áreas novas criadas no Sanity caem no FALLBACK_THEME (não quebram nada).
 */

export type AreaTone = "creme" | "linho" | "taupe" | "carvao";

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
  tone: "carvao",
  motif: "curve",
  group: "energia",
  hero: {
    suggestion:
      "Mesa clara do consultório com caderno aberto e caneta, luz lateral de janela, tons creme e linho, foto levemente dessaturada.",
    alt: "Caderno de anotações clínicas aberto sobre a mesa do consultório",
  },
};

export const AREA_THEMES: Record<string, AreaTheme> = {
  "emagrecimento-e-saude-metabolica": {
    tone: "linho",
    motif: "descent",
    group: "metabolismo",
    hero: {
      suggestion:
        "Mãos de mulher (40+) amarrando o tênis sobre piso de madeira clara, luz natural da manhã, 50 mm, fundo desfocado em creme e linho, tratamento levemente dessaturado.",
      alt: "Mulher amarrando o tênis antes de uma caminhada pela manhã",
    },
  },
  "menopausa-e-saude-da-mulher": {
    tone: "creme",
    motif: "moon",
    group: "hormonios",
    hero: {
      suggestion:
        "Retrato sereno de mulher de 50 anos olhando pela janela, luz quente de fim de tarde, roupas em linho cru e creme, plano médio.",
      alt: "Mulher de cerca de 50 anos olhando pela janela em um fim de tarde",
    },
  },
  "composicao-corporal": {
    tone: "taupe",
    motif: "strata",
    group: "metabolismo",
    hero: {
      suggestion:
        "Still life de tecidos dobrados em camadas (linho, lã, algodão) em creme, areia e taupe, luz rasante lateral, macro 85 mm — metáfora das camadas do corpo.",
      alt: "Tecidos naturais dobrados em camadas sobrepostas, em tons de creme e taupe",
    },
  },
  "massa-muscular": {
    tone: "carvao",
    motif: "fibers",
    group: "metabolismo",
    hero: {
      suggestion:
        "Mulher madura fazendo agachamento com halter em estúdio claro de paredes off-white, luz lateral, foco nos braços e na postura, 35 mm.",
      alt: "Mulher madura fazendo exercício de força com halter em estúdio claro",
    },
  },
  "resistencia-insulinica": {
    tone: "creme",
    motif: "lattice",
    group: "metabolismo",
    hero: {
      suggestion:
        "Prato de cerâmica artesanal creme com legumes, grãos e azeite visto de cima, mesa de madeira clara, luz de janela, sem marcas.",
      alt: "Prato equilibrado com legumes e grãos sobre mesa de madeira",
    },
  },
  "saude-hormonal": {
    tone: "carvao",
    motif: "waves",
    group: "hormonios",
    hero: {
      suggestion:
        "Dra. Marcela analisando exames impressos à mesa do consultório da Relive, caneta na mão, luz lateral, enquadramento de ombro para cima.",
      alt: "Dra. Marcela Verbena analisando exames laboratoriais no consultório",
    },
  },
  tireoide: {
    tone: "linho",
    motif: "lobes",
    group: "hormonios",
    hero: {
      suggestion:
        "Detalhe do pescoço e colo de uma mulher com blusa de gola canoa em linho, mão tocando levemente a base do pescoço, fundo creme, luz difusa.",
      alt: "Mulher tocando levemente a base do pescoço, região da tireoide",
    },
  },
  sono: {
    tone: "carvao",
    motif: "night",
    group: "energia",
    hero: {
      suggestion:
        "Quarto em penumbra com lençóis de linho amarrotados e abajur quente aceso, sem pessoas, 35 mm, tons carvão e luz âmbar suave.",
      alt: "Quarto em penumbra com cama de lençóis de linho e abajur aceso",
    },
  },
  fadiga: {
    tone: "taupe",
    motif: "bars",
    group: "energia",
    hero: {
      suggestion:
        "Mulher sentada no sofá segurando uma xícara, olhar distante, luz fria de janela contrastando com interior quente em tons de areia, plano médio.",
      alt: "Mulher sentada no sofá segurando uma xícara, com expressão cansada",
    },
  },
  "libido-e-saude-feminina": {
    tone: "creme",
    motif: "orbits",
    group: "hormonios",
    hero: {
      suggestion:
        "Duas mãos entrelaçadas sobre lençol de linho claro, luz suave e quente, close sem rostos — discreto e elegante.",
      alt: "Mãos de um casal entrelaçadas sobre lençol claro",
    },
  },
  nutricao: {
    tone: "linho",
    motif: "seeds",
    group: "metabolismo",
    hero: {
      suggestion:
        "Frutas, folhas e sementes em cestos de palha sobre bancada clara, luz da manhã, 50 mm, cores naturais levemente dessaturadas.",
      alt: "Frutas, folhas e sementes frescas em cestos de palha",
    },
  },
  longevidade: {
    tone: "taupe",
    motif: "rings",
    group: "energia",
    hero: {
      suggestion:
        "Mulher de 60 anos caminhando em parque arborizado de Campinas ao amanhecer, plano aberto, luz contra, tratamento quente e dessaturado.",
      alt: "Mulher de cerca de 60 anos caminhando em um parque arborizado ao amanhecer",
    },
  },
  "saude-intestinal-e-inflamacao": {
    tone: "creme",
    motif: "meander",
    group: "energia",
    hero: {
      suggestion:
        "Potes de vidro com alimentos fermentados (iogurte, kefir, vegetais) sobre bancada de pedra clara, luz lateral, still life em tons creme.",
      alt: "Potes de vidro com alimentos fermentados sobre bancada de pedra",
    },
  },
};

export function areaTheme(slug: string | null | undefined): AreaTheme {
  return (slug && AREA_THEMES[slug]) || FALLBACK_THEME;
}

/**
 * Cor do traço e do texto sobre cada superfície (AA para texto corrido):
 * creme/linho/taupe-claro → carvão; carvão → creme.
 */
export const TONE_INK: Record<AreaTone, { text: string; muted: string; line: string; dark: boolean }> = {
  creme: { text: "text-carvao", muted: "text-cinza", line: "text-carvao/30", dark: false },
  linho: { text: "text-carvao", muted: "text-cinza", line: "text-carvao/30", dark: false },
  taupe: { text: "text-carvao", muted: "text-carvao", line: "text-carvao/35", dark: false },
  carvao: { text: "text-creme", muted: "text-creme/75", line: "text-creme/30", dark: true },
};

/** Tom equivalente do <ImageSlot/>. */
export function slotTone(tone: AreaTone): "cream" | "sand" | "graphite" {
  if (tone === "carvao") return "graphite";
  return tone === "creme" ? "cream" : "sand";
}
