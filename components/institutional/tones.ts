/**
 * Tons de superfície usados nos cards das páginas institucionais (v2).
 * `clay` usa uma terracota mais profunda (`.inst-clay-deep`) para texto pequeno em creme passar AA.
 */
export type InstTone = "forest" | "moss" | "clay" | "sage" | "blush" | "paper";

export const tone: Record<InstTone, { card: string; muted: string; chip: string; dark: boolean }> = {
  forest: { card: "bg-forest text-cream", muted: "text-cream/75", chip: "tag tag-dark", dark: true },
  moss: { card: "bg-moss text-cream", muted: "text-cream/75", chip: "tag tag-dark", dark: true },
  clay: { card: "inst-clay-deep", muted: "text-cream/85", chip: "tag tag-dark", dark: true },
  sage: { card: "bg-sage-soft text-forest", muted: "text-forest/75", chip: "tag", dark: false },
  blush: { card: "bg-blush text-forest", muted: "text-forest/75", chip: "tag", dark: false },
  paper: { card: "card-soft text-forest", muted: "text-muted-foreground", chip: "tag", dark: false },
};

export const pad2 = (n: number) => String(n).padStart(2, "0");
