import { BlogSection, pickLatestReviewed } from "@/components/home/BlogSection";
import { ClinicSection } from "@/components/home/ClinicSection";
import { HomeHero } from "@/components/home/HomeHero";
import {
  AboutSection,
  AreasSection,
  ConceptSection,
  ConsultationSection,
  EvaluationSection,
  NewLookSection,
  SymptomsSection,
  ThemesMarquee,
  ThoughtsSection,
} from "@/components/home/HomeSections";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticleSummaries, getAreas } from "@/lib/content";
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
  const [allAreas, articles] = await Promise.all([getAreas(), getArticleSummaries()]);
  const areas = allAreas.filter((a) => a.showOnHome);
  const latest = pickLatestReviewed(articles);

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
      <ThemesMarquee />
      <NewLookSection />
      <SymptomsSection />
      <ConceptSection />
      <EvaluationSection />
      <ConsultationSection />
      <AreasSection areas={areas} />
      <AboutSection areaCount={allAreas.length} articleCount={articles.length} />
      <BlogSection articles={latest} areas={allAreas} />
      <ThoughtsSection />
      <ClinicSection />
      <CtaBand />
    </>
  );
}
