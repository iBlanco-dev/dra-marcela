/**
 * Fotos já produzidas para os `ImageSlot` (por `id`). Quando um id está aqui, o slot mostra a foto
 * em vez do painel de sugestão — sem precisar passar `src` em cada página.
 * Arquivos em public/images/slots/<id>.webp, já recortados na proporção do slot.
 * Imagens geradas por IA (Magnific, 30/11/2026) — ver docs/redesign/prompts.md — exceto as fotos reais
 * da Relive (fachada).
 * `alt` aqui sobrescreve o alt do slot (quando a foto difere da sugestão original).
 */
export type SlotImage = { src: string; width: number; height: number; alt?: string };

// Fotos substituídas ganham sufixo de versão no arquivo (evita cache antigo do CDN/navegador).
const VERSIONED: Record<string, string> = Object.fromEntries(
  [
    "area-menopausa-e-saude-da-mulher",
    "home-area-massa-muscular",
    "area-libido-e-saude-feminina",
    "area-fadiga",
    "home-novo-olhar",
    "area-emagrecimento-e-saude-metabolica",
    "area-massa-muscular",
    "area-longevidade",
    "area-tireoide",
    "home-area-composicao-corporal",
    "home-area-menopausa-e-saude-da-mulher",
  ].map((id) => [id, "-v2"]),
);

const p = (id: string, width = 768, height = 960, alt?: string): [string, SlotImage] => [
  id,
  { src: `/images/slots/${id}${VERSIONED[id] ?? ""}.webp`, width, height, alt },
];

export const SLOT_IMAGES: Record<string, SlotImage> = Object.fromEntries([
  // Home
  p("home-novo-olhar"),
  p("home-consultorio", 1229, 768, "Mesa de consultório preparada para uma consulta, com caderno, exames e duas cadeiras frente a frente"),
  p("home-area-emagrecimento-e-saude-metabolica", 614, 768, "Refeição equilibrada sobre mesa de linho clara, em luz natural"),
  p("home-area-menopausa-e-saude-da-mulher", 768, 960, "Mulher caminhando sorridente em uma trilha arborizada ao entardecer"),
  p("home-area-composicao-corporal", 768, 960, "Mão feminina segurando um halter leve durante um exercício de força, em ambiente claro"),
  p("home-area-massa-muscular", 768, 960, "Mão de mulher segurando um kettlebell sobre piso de madeira clara"),
  // Áreas (hero)
  p("area-emagrecimento-e-saude-metabolica"),
  p("area-menopausa-e-saude-da-mulher"),
  p("area-composicao-corporal"),
  p("area-massa-muscular"),
  p("area-resistencia-insulinica"),
  p("area-saude-hormonal", 768, 960, "Exames laboratoriais impressos e óculos sobre a mesa do consultório"),
  p("area-tireoide"),
  p("area-sono"),
  p("area-fadiga"),
  p("area-nutricao"),
  p("area-longevidade"),
  p("area-saude-intestinal-e-inflamacao"),
  p("area-libido-e-saude-feminina"),
  // Fotos reais da Relive (fachada, enviada pela cliente)
  p("relive-fachada", 1920, 823),
  p("home-clinica-fachada", 1440, 1080, "Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, 686, em Nova Campinas"),
  // Institucionais
  p("agendar-recepcao-boas-vindas", 768, 960, "Balcão de recepção com celular e agenda de papel para marcar consultas"),
]);
