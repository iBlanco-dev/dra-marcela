"use client";

import { CircleAlert, CircleCheck, CircleX } from "lucide-react";
import type { Check } from "@/sanity/lib/articleChecks";

const ICON = {
  ok: <CircleCheck size={16} className="text-[#5f6f52]" aria-label="ok" />,
  warning: <CircleAlert size={16} className="text-[#9a7330]" aria-label="atenção" />,
  error: <CircleX size={16} className="text-[#9c4a3c]" aria-label="corrigir" />,
};

/** Checklist do post (mesmas regras do Studio e da planilha: sanity/lib/articleChecks.ts). */
export function Checklist({ checks }: { checks: Check[] }) {
  const sorted = [...checks].sort((a, b) => rank(a.level) - rank(b.level));
  const errors = checks.filter((c) => c.level === "error").length;
  const warnings = checks.filter((c) => c.level === "warning").length;
  return (
    <div>
      <p className="mb-3 text-sm text-forest/60">
        {errors > 0
          ? `${errors} ${errors === 1 ? "item precisa" : "itens precisam"} de correção antes de publicar.`
          : warnings > 0
            ? `Pronto para publicar. ${warnings} ${warnings === 1 ? "sugestão" : "sugestões"} de melhoria.`
            : "Tudo certo para publicar."}
      </p>
      <ul className="space-y-2">
        {sorted.map((c) => (
          <li key={c.id} className="flex gap-2.5 text-sm">
            <span className="mt-0.5 shrink-0">{ICON[c.level]}</span>
            <span>
              <span className={c.level === "ok" ? "text-forest/60" : "text-forest"}>{c.label}</span>
              {c.hint && c.level !== "ok" && <span className="mt-0.5 block text-xs leading-relaxed text-forest/50">{c.hint}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const rank = (l: Check["level"]) => (l === "error" ? 0 : l === "warning" ? 1 : 2);
