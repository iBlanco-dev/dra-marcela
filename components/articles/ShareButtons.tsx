"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";

const noopSubscribe = () => () => {};

/**
 * Compartilhar sem scripts de terceiros: WhatsApp (link wa.me), copiar link e,
 * quando o navegador oferece, o compartilhamento nativo (Web Share API).
 * O link do WhatsApp é um <a> comum — funciona sem JS.
 */
export function ShareButtons({ url, title, className = "" }: { url: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  // false no servidor e na hidratação; true depois, se o navegador suportar (sem mismatch).
  const canShare = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator.share === "function",
    () => false,
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copie o link do artigo:", url);
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      /* cancelado pelo usuário */
    }
  };

  const btn =
    "inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-sm font-medium text-forest shadow-[0_1px_0_color-mix(in_oklab,var(--forest)_8%,transparent)] transition-colors duration-300 hover:bg-forest hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay";

  return (
    <div className={`flex flex-wrap items-center gap-2 rounded-[1.5rem] bg-mist p-3 pl-5 ${className}`}>
      <span className="mr-2 text-sm font-medium text-forest/70">Compartilhar</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={btn}
      >
        <WhatsAppGlyph size={15} />
        WhatsApp
      </a>
      <button type="button" onClick={copy} className={btn}>
        {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
        <span aria-live="polite">{copied ? "Link copiado" : "Copiar link"}</span>
      </button>
      {canShare && (
        <button type="button" onClick={share} className={btn}>
          <Share2 size={14} aria-hidden="true" />
          Mais opções
        </button>
      )}
    </div>
  );
}
