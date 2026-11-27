import Link from "next/link";
import { clinic, whatsappUrl } from "@/lib/site";

const navLinks = [
  { href: "/sobre", label: "Sobre Marcela" },
  { href: "/abordagem", label: "Abordagem" },
  { href: "/responsividade-biologica", label: "Responsividade Biológica™" },
  { href: "/areas-de-atuacao", label: "Áreas de atuação" },
  { href: "/artigos", label: "Artigos" },
  { href: "/relive-med-clinic", label: "Relive Med Clinic" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container-editorial py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-serif text-3xl text-foreground">
            Marcela <span className="italic">Verbena</span>
          </div>
          <p className="mt-2 eyebrow">Médica — CRM-SP 121036</p>
          <p className="mt-6 max-w-md text-sm text-muted-foreground leading-relaxed">
            Fundadora e diretora médica da Relive Med Clinic. Uma medicina para compreender por que o corpo
            mudou — e construir sua próxima e melhor fase.
          </p>
        </div>
        <div>
          <h4 className="eyebrow mb-4">Navegar</h4>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-foreground text-muted-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="eyebrow mb-4">Atendimento</h4>
          <address className="not-italic text-sm text-muted-foreground leading-relaxed">
            {clinic.name}
            <br />
            {clinic.address.street}
            <br />
            {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
          </address>
          <p className="mt-4 text-sm">
            <a href={whatsappUrl()} className="text-foreground gold-underline">
              WhatsApp {clinic.phone}
            </a>
          </p>
          <p className="mt-2 text-sm">
            <a href={clinic.instagramUrl} className="text-muted-foreground hover:text-foreground">
              @{clinic.instagram}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-editorial py-6 flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p className="max-w-2xl leading-relaxed">
            O conteúdo deste site possui finalidade informativa e educativa. Não substitui consulta médica,
            diagnóstico, prescrição ou tratamento individualizado.
          </p>
          <div className="flex flex-col gap-2 md:items-end">
            <nav aria-label="Documentos institucionais" className="flex flex-wrap gap-x-4 gap-y-2">
              <Link href="/politica-de-privacidade" className="hover:text-foreground">
                Política de Privacidade
              </Link>
              <Link href="/termos-de-uso" className="hover:text-foreground">
                Termos de Uso
              </Link>
              <Link href="/aviso-medico" className="hover:text-foreground">
                Aviso Médico
              </Link>
            </nav>
            <p>© 2026 Dra. Marcela Verbena</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
