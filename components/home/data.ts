/** Listas estáticas da home, copiadas do componente original (routes-BqGy5i86.js). */

export const symptoms = [
  "Dificuldade para emagrecer",
  "Perda de massa muscular",
  "Alterações da menopausa",
  "Baixa energia",
  "Sono não reparador",
  "Resistência insulínica",
  "Mudanças na libido",
  "Recuperação lenta",
  "Alterações na tireoide",
  "Dificuldade em manter resultados",
  "Envelhecimento e prevenção",
  "Composição corporal",
] as const;

export const responsivenessVerbs = [
  "Responder",
  "Adaptar-se",
  "Recuperar-se",
  "Reorganizar-se",
  "Retornar ao equilíbrio",
  "Preservar funcionalidade",
] as const;

export const evaluationItems = [
  "História",
  "Sintomas",
  "Exames",
  "Medicamentos",
  "Composição corporal",
  "Alimentação",
  "Sono",
  "Exercício",
  "Fase hormonal",
  "Comportamento",
  "Rotina",
  "Objetivos",
] as const;

export const thoughts = [
  "O corpo saudável responde.",
  "Emagrecer não é apenas perder peso.",
  "Músculo é patrimônio biológico.",
  "A menopausa não começa no último ciclo menstrual.",
  "Sono não é pausa. É tratamento.",
  "Longevidade sem autonomia é apenas sobrevivência.",
  "A alimentação não é a vilã.",
  "Metabolismo não é uma calculadora de calorias.",
] as const;

/** Índice com dois dígitos ("01", "02"…), como no original. */
export function pad2(i: number) {
  return String(i + 1).padStart(2, "0");
}

/**
 * Redesign: os 12 sintomas originais agrupados por tema (todos os textos originais preservados).
 * Os títulos dos grupos são texto novo (ver docs/redesign/copy-home.md).
 */
export const symptomGroups = [
  {
    key: "metabolismo",
    title: "Peso e metabolismo",
    items: [
      "Dificuldade para emagrecer",
      "Resistência insulínica",
      "Dificuldade em manter resultados",
      "Composição corporal",
    ],
  },
  {
    key: "musculo",
    title: "Músculo e recuperação",
    items: ["Perda de massa muscular", "Recuperação lenta"],
  },
  {
    key: "hormonios",
    title: "Hormônios",
    items: ["Alterações da menopausa", "Alterações na tireoide", "Mudanças na libido"],
  },
  {
    key: "energia",
    title: "Energia, sono e tempo",
    items: ["Baixa energia", "Sono não reparador", "Envelhecimento e prevenção"],
  },
] as const satisfies readonly { key: string; title: string; items: readonly (typeof symptoms)[number][] }[];

/** Temas do marquee (vêm do subtítulo do hero). */
export const marqueeThemes = [
  "Metabolismo",
  "Composição corporal",
  "Saúde hormonal",
  "Energia",
  "Sono",
  "Envelhecimento",
] as const;

/** Etapas da primeira consulta — texto novo, sóbrio, sem promessa de resultado. */
export const consultationSteps = [
  {
    title: "Escuta",
    text: "Começamos pela sua história: o que mudou, quando mudou e o que você já tentou até aqui.",
  },
  {
    title: "Avaliação integrada",
    text: "Sintomas, exames anteriores, medicamentos, rotina, sono, alimentação e exercício são analisados em conjunto — não como peças isoladas.",
  },
  {
    title: "Prioridades",
    text: "Com o quadro completo, definimos o que precisa ser investigado, ajustado ou tratado primeiro.",
  },
  {
    title: "Acompanhamento",
    text: "O plano é revisto ao longo do tempo, de acordo com a forma como o seu organismo responde.",
  },
] as const;
