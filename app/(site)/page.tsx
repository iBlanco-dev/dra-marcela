import { ClinicSection } from "@/components/home/ClinicSection";
import { HomeHero } from "@/components/home/HomeHero";
import {
  AboutSection,
  AreasSection,
  ConceptSection,
  CtaSection,
  EvaluationSection,
  NewLookSection,
  SymptomsSection,
  ThoughtsSection,
} from "@/components/home/HomeSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAreas } from "@/lib/content";
import { site } from "@/lib/site";
import { graph, physicianNode, clinicNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

// Original: og:image apontava para o retrato vertical declarando 1200×630 (bug);
// aqui usamos a OG padrão 1200×630 do buildMetadata.
export const metadata = buildMetadata({
  title: site.defaultTitle,
  description: site.defaultDescription,
  path: "/",
  ogTitle: site.defaultTitle,
  ogDescription: site.tagline,
});

export default async function HomePage() {
  const areas = (await getAreas()).filter((a) => a.showOnHome);

  return (
    <>
      <JsonLd
        data={graph(
          websiteNode(),
          physicianNode(),
          clinicNode(),
          webPageNode({ path: "/", name: site.defaultTitle, description: site.defaultDescription }),
        )}
      />
      <HomeHero />
      <NewLookSection />
      <SymptomsSection />
      <ConceptSection />
      <EvaluationSection />
      <AreasSection areas={areas} />
      <AboutSection />
      <ThoughtsSection />
      <ClinicSection />
      <CtaSection />
    </>
  );
}
