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
