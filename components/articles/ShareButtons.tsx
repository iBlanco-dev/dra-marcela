"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, MessageCircle, Share2 } from "lucide-react";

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
    "inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:border-graphite hover:bg-graphite hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="eyebrow mr-1">Compartilhar</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={btn}
      >
        <MessageCircle size={14} aria-hidden="true" />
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
