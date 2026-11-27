import Link from "next/link";
import { simpleCrumbs } from "@/components/layout/Breadcrumb";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { graph, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

const path = "/aviso-medico";
const name = "Aviso Médico";
const description =
  "O conteúdo deste site tem finalidade informativa e educativa e não substitui consulta médica, diagnóstico, prescrição ou tratamento individualizado.";

export const metadata = buildMetadata({
  title: "Aviso Médico | Dra. Marcela Verbena",
  description,
  path,
  ogTitle: "Aviso Médico",
  ogDescription: "Conteúdo informativo e educativo. Não substitui consulta médica.",
});

export default function MedicalDisclaimerPage() {
  return (
    <>
      <JsonLd data={graph(websiteNode(), webPageNode({ path, name, description }))} />
      <LegalPage
        title="Aviso Médico"
        lead="O conteúdo publicado aqui tem finalidade informativa e educativa. Ele não substitui a avaliação individual de um médico."
        crumbs={simpleCrumbs(name, path)}
        updatedAt="27 de julho de 2026"
      >
        <LegalSection title="1. Natureza do conteúdo">
          <p>
            Os textos, artigos e materiais deste site foram elaborados com finalidade informativa e educativa, para apoiar a
            compreensão de temas de saúde metabólica, hormonal, composição corporal, sono e longevidade.
          </p>
          <p>
            Nenhum conteúdo aqui publicado constitui consulta médica, diagnóstico, prescrição, orientação terapêutica
            individualizada ou segunda opinião clínica.
          </p>
        </LegalSection>
        <LegalSection title="2. Não substituição da consulta médica">
          <p>
            Cada organismo responde de forma diferente. Sintomas semelhantes podem ter causas distintas, e um mesmo exame pode
            ter significados diferentes conforme a história clínica. Por isso, nenhuma informação deste site deve ser aplicada
            isoladamente a um caso individual.
          </p>
          <p>
            Antes de iniciar, interromper ou modificar qualquer tratamento, medicamento, suplemento, dieta ou programa de
            exercícios, procure avaliação médica presencial.
          </p>
        </LegalSection>
        <LegalSection title="3. Situações de urgência">
          <p>
            Este site não é canal de atendimento de urgência ou emergência. Em caso de sintomas agudos ou risco à vida, procure
            imediatamente um serviço de pronto atendimento ou acione o SAMU pelo telefone 192.
          </p>
        </LegalSection>
        <LegalSection title="4. Ausência de relação médico-paciente">
          <p>
            A leitura deste site, o envio de mensagens pelas redes sociais ou o contato inicial por WhatsApp não estabelecem
            relação médico-paciente. Essa relação se inicia apenas com a consulta formalmente agendada e realizada.
          </p>
          <p>Não são fornecidos, por nenhum canal digital, diagnósticos, interpretações de exames ou condutas individualizadas.</p>
        </LegalSection>
        <LegalSection title="5. Sigilo e dados de saúde">
          <p>
            Informações de saúde não devem ser enviadas por canais públicos ou por mensagens. Todo dado clínico é tratado
            exclusivamente no contexto do atendimento, sob sigilo profissional previsto no Código de Ética Médica.
          </p>
        </LegalSection>
        <LegalSection title="6. Sobre resultados">
          <p>
            Nenhum conteúdo deste site promete, garante ou sugere resultados. Respostas a tratamentos variam conforme histórico,
            contexto clínico, adesão e fatores individuais. Não são divulgados “antes e depois”, comparações entre pacientes ou
            promessas de desempenho, em conformidade com as normas do Conselho Federal de Medicina sobre publicidade médica.
          </p>
        </LegalSection>
        <LegalSection title="7. Sobre a Responsividade Biológica™">
          <p>
            A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não
            representa especialidade médica reconhecida, diagnóstico oficial, exame validado ou garantia de resultado.
          </p>
        </LegalSection>
        <LegalSection title="8. Revisão do conteúdo">
          <p>
            Os artigos indicam, em cada página, o estado de revisão médica e, quando aplicável, as referências científicas
            utilizadas. Conteúdos em processo de revisão são sinalizados como tal. A ciência evolui: textos podem ser
            atualizados a qualquer momento.
          </p>
          <p>
            Para leitura completa das condições de uso, veja os{" "}
            <Link href="/termos-de-uso" className="text-foreground gold-underline">
              Termos de Uso
            </Link>{" "}
            e a{" "}
            <Link href="/politica-de-privacidade" className="text-foreground gold-underline">
              Política de Privacidade
            </Link>
            .
          </p>
        </LegalSection>
        <LegalSection title="9. Responsável técnica">
          <p>Dra. Marcela Verbena — Médica, CRM-SP 121036.</p>
        </LegalSection>
      </LegalPage>
    </>
  );
}
