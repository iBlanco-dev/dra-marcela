import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/** Réplica do PageShell original (`P`): header + main + footer. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
