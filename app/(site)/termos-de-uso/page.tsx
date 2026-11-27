import Link from "next/link";
import { simpleCrumbs } from "@/components/layout/Breadcrumb";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { graph, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

const path = "/termos-de-uso";
const name = "Termos de Uso";
const description =
  "Condições de uso do site da Dra. Marcela Verbena: finalidade informativa do conteúdo, direitos autorais, uso de marcas e limitações de responsabilidade.";

export const metadata = buildMetadata({
  title: "Termos de Uso | Dra. Marcela Verbena",
  description,
  path,
  ogTitle: "Termos de Uso",
  ogDescription: "Condições de uso do conteúdo publicado neste site.",
});

export default function TermsOfUsePage() {
  return (
    <>
      <JsonLd data={graph(websiteNode(), webPageNode({ path, name, description }))} />
      <LegalPage
        title="Termos de Uso"
        lead="Condições aplicáveis ao acesso e ao uso deste site e do conteúdo nele publicado."
        crumbs={simpleCrumbs(name, path)}
        updatedAt="27 de julho de 2026"
      >
        <LegalSection title="1. Aceitação">
          <p>
            Ao acessar este site, você concorda com estes Termos de Uso e com a{" "}
            <Link href="/politica-de-privacidade" className="text-foreground gold-underline">
              Política de Privacidade
            </Link>
            . Caso não concorde com qualquer disposição, recomenda-se não utilizar o site.
          </p>
        </LegalSection>
        <LegalSection title="2. Finalidade do site">
          <p>
            Este site é um espaço de informação e educação em saúde, mantido pela Dra. Marcela Verbena — Médica, CRM-SP 121036.
            Ele apresenta a trajetória profissional, a abordagem clínica, as áreas de interesse e um acervo de artigos autorais.
          </p>
          <p>
            O site não realiza consultas, não emite diagnósticos, não prescreve tratamentos e não substitui atendimento médico
            presencial. Consulte também o{" "}
            <Link href="/aviso-medico" className="text-foreground gold-underline">
              Aviso Médico
            </Link>
            .
          </p>
        </LegalSection>
        <LegalSection title="3. Conteúdo e propriedade intelectual">
          <p>
            Todo o conteúdo publicado — textos, artigos, imagens, identidade visual, estrutura editorial e materiais conceituais
            — é protegido pela legislação de direitos autorais e não pode ser copiado, reproduzido, redistribuído ou utilizado
            comercialmente sem autorização prévia e por escrito.
          </p>
          <p>
            A expressão <em>Responsividade Biológica™</em> é uma estrutura conceitual autoral utilizada como organização de
            raciocínio clínico e linguagem educativa. Não se trata de especialidade médica reconhecida, diagnóstico oficial,
            exame validado ou promessa de resultado.
          </p>
          <p>
            Citações em contexto acadêmico ou jornalístico são permitidas desde que acompanhadas de atribuição clara de autoria
            e do endereço da página original.
          </p>
        </LegalSection>
        <LegalSection title="4. Uso adequado">
          <p>O visitante compromete-se a não:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>utilizar o site para fins ilícitos ou contrários à ética médica;</li>
            <li>tentar acessar áreas restritas, comprometer a segurança ou a disponibilidade do serviço;</li>
            <li>extrair conteúdo de forma automatizada para republicação;</li>
            <li>reproduzir o conteúdo de modo a sugerir vínculo, endosso ou parceria inexistentes.</li>
          </ul>
        </LegalSection>
        <LegalSection title="5. Atualização e revisão do conteúdo">
          <p>
            O conteúdo científico é revisado periodicamente e pode ser alterado sem aviso prévio, acompanhando a evolução das
            evidências. Artigos ainda em processo de revisão médica são identificados como tal na própria página.
          </p>
        </LegalSection>
        <LegalSection title="6. Links externos">
          <p>
            Este site pode conter links para páginas de terceiros — periódicos científicos, bases de dados, mapas e redes
            sociais. Esses conteúdos não estão sob controle editorial deste site, que não responde por sua exatidão,
            disponibilidade ou políticas próprias.
          </p>
        </LegalSection>
        <LegalSection title="7. Limitação de responsabilidade">
          <p>
            O conteúdo é oferecido no estado em que se encontra, sem garantia de aplicabilidade a casos individuais. Decisões
            tomadas com base exclusivamente em informações deste site são de responsabilidade de quem as toma. Nenhuma relação
            médico-paciente é estabelecida pela simples leitura destas páginas.
          </p>
        </LegalSection>
        <LegalSection title="8. Legislação aplicável">
          <p>
            Estes Termos são regidos pela legislação brasileira, incluindo o Código de Ética Médica e as resoluções do Conselho
            Federal de Medicina aplicáveis à publicidade e à informação em saúde. Fica eleito o foro da comarca de Campinas/SP
            para dirimir eventuais controvérsias.
          </p>
        </LegalSection>
      </LegalPage>
    </>
  );
}
