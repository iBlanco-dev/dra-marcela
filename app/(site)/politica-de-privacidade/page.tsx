import { simpleCrumbs } from "@/components/layout/Breadcrumb";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { graph, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

const path = "/politica-de-privacidade";
const name = "Política de Privacidade";
const description =
  "Como os dados pessoais dos visitantes deste site são coletados, utilizados, armazenados e protegidos, em conformidade com a LGPD (Lei 13.709/2018).";

export const metadata = buildMetadata({
  title: "Política de Privacidade | Dra. Marcela Verbena",
  description,
  path,
  ogTitle: "Política de Privacidade",
  ogDescription: "Tratamento de dados pessoais neste site, em conformidade com a LGPD.",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={graph(websiteNode(), webPageNode({ path, name, description }))} />
      <LegalPage
        title="Política de Privacidade"
        lead="Como tratamos os dados pessoais de quem visita este site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
        crumbs={simpleCrumbs(name, path)}
        updatedAt="27 de julho de 2026"
      >
        <LegalSection title="1. Quem é o responsável pelos dados">
          <p>
            Este site é de titularidade da Dra. Marcela Verbena — Médica, CRM-SP 121036 — e tem finalidade informativa e
            educativa. O atendimento clínico é realizado na Relive Med Clinic, em Campinas/SP.
          </p>
          <p>
            Solicitações relacionadas a dados pessoais podem ser encaminhadas pelos canais de contato indicados na página de
            agendamento.
          </p>
        </LegalSection>
        <LegalSection title="2. Quais dados são coletados">
          <p>
            Este site não possui formulários de cadastro, área de login ou banco de dados de pacientes. A navegação é pública e
            não exige identificação.
          </p>
          <p>
            Podem ser coletados dados de navegação de forma agregada e não identificada — como páginas visitadas, tempo de
            permanência, origem do acesso, tipo de dispositivo e navegador — por meio de ferramentas de estatística de audiência,
            quando estiverem ativas.
          </p>
          <p>
            Caso você opte por iniciar uma conversa por WhatsApp ou por redes sociais a partir dos links deste site, os dados
            compartilhados nesses canais são tratados pelas respectivas plataformas e pela equipe da clínica, exclusivamente para
            responder à sua solicitação de informação ou agendamento.
          </p>
        </LegalSection>
        <LegalSection title="3. Para que os dados são utilizados">
          <p>Os dados eventualmente coletados são utilizados para:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>compreender o desempenho e a audiência do conteúdo publicado;</li>
            <li>melhorar a navegação, a acessibilidade e a qualidade editorial do site;</li>
            <li>responder a solicitações de informação e de agendamento;</li>
            <li>cumprir obrigações legais e regulatórias aplicáveis.</li>
          </ul>
          <p>
            Nenhum dado de navegação é utilizado para diagnóstico, para decisões clínicas ou para publicidade de procedimentos
            médicos.
          </p>
        </LegalSection>
        <LegalSection title="4. Bases legais">
          <p>
            O tratamento de dados observa as bases legais previstas no artigo 7º da LGPD, especialmente o legítimo interesse
            (para estatísticas de audiência e segurança), o consentimento (quando solicitado) e o cumprimento de obrigação legal
            ou regulatória.
          </p>
        </LegalSection>
        <LegalSection title="5. Cookies e ferramentas de terceiros">
          <p>
            Este site pode utilizar cookies estritamente necessários ao seu funcionamento e, quando ativas, ferramentas de
            medição de audiência de terceiros. Você pode bloquear ou apagar cookies nas configurações do seu navegador; o
            bloqueio de cookies não impede o acesso ao conteúdo.
          </p>
          <p>
            Páginas externas eventualmente acessadas a partir daqui — como mapas, redes sociais e aplicativos de mensagem —
            possuem políticas de privacidade próprias, pelas quais este site não responde.
          </p>
        </LegalSection>
        <LegalSection title="6. Compartilhamento e armazenamento">
          <p>
            Dados pessoais não são vendidos, alugados ou cedidos a terceiros para fins comerciais. O compartilhamento ocorre
            apenas com prestadores de serviço necessários à operação do site e da comunicação com a clínica, ou mediante
            determinação legal ou judicial.
          </p>
          <p>
            Os dados são mantidos apenas pelo tempo necessário às finalidades descritas nesta política ou pelos prazos exigidos
            pela legislação aplicável.
          </p>
        </LegalSection>
        <LegalSection title="7. Dados sensíveis de saúde">
          <p>
            Este site não é canal para envio de informações de saúde. Sintomas, resultados de exames, histórico clínico e
            quaisquer outros dados sensíveis não devem ser enviados por formulários, mensagens públicas ou redes sociais. Essas
            informações devem ser tratadas exclusivamente em consulta médica, protegidas pelo sigilo profissional.
          </p>
        </LegalSection>
        <LegalSection title="8. Seus direitos">
          <p>
            Nos termos do artigo 18 da LGPD, você pode solicitar a confirmação da existência de tratamento, o acesso, a correção,
            a anonimização, a portabilidade ou a eliminação dos seus dados, bem como revogar consentimento anteriormente
            concedido. As solicitações são respondidas nos prazos previstos em lei.
          </p>
        </LegalSection>
        <LegalSection title="9. Segurança">
          <p>
            São adotadas medidas técnicas e administrativas razoáveis para proteger os dados contra acessos não autorizados,
            perda, alteração ou divulgação indevida. Nenhum sistema, contudo, é integralmente imune a incidentes.
          </p>
        </LegalSection>
        <LegalSection title="10. Alterações desta política">
          <p>
            Esta política pode ser atualizada a qualquer momento para refletir mudanças no site, nas ferramentas utilizadas ou
            na legislação. A data da última atualização está indicada no início desta página.
          </p>
        </LegalSection>
      </LegalPage>
    </>
  );
}
