/**
 * Glifo do WhatsApp em traço fino (o lucide-react 1.x não tem ícones de marca).
 * Sempre decorativo: o texto/aria-label do link é que descreve a ação.
 */
export function WhatsAppGlyph({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .4-.2.6-.6.8-.6.3-1.4.4-2.2.2-2.6-.7-4.6-2.7-5.3-5.3-.2-.8-.1-1.6.2-2.2z" />
    </svg>
  );
}
