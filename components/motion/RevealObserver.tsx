"use client";

import { useEffect } from "react";

/**
 * Um único observador para o site inteiro: adiciona `.is-in` a todo elemento com
 * `data-reveal`, `data-stagger` ou `data-draw` quando ele entra na tela.
 * Server Components só precisam do atributo — nada de wrappers client.
 * Sem JS, o CSS não esconde nada (regras dependem de `html.js`).
 */
const SELECTOR = "[data-reveal]:not(.is-in),[data-stagger]:not(.is-in),[data-draw]:not(.is-in)";

export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    scan();

    // Navegação client-side do Next troca o conteúdo sem recarregar: re-escaneia.
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
