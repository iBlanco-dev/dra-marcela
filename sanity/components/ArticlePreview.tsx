import { useEffect, useState, type ReactNode } from "react";
import { LaunchIcon } from "@sanity/icons/Launch";
import { Badge, Box, Button, Card, Container, Flex, Heading, Stack, Text } from "@sanity/ui";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";
import { useClient } from "sanity";
import type { UserViewComponent } from "sanity/structure";
import { urlFor } from "@/lib/sanity/image";
import { articleChecks, isQuickAnswer, readingMinutes, type ArticleDoc } from "../lib/articleChecks";
import { formatBR } from "../lib/dates";
import { ChecklistSummary } from "./ArticleChecklist";

/**
 * Aba “Prévia” do artigo: mostra o rascunho como ele vai aparecer no site — título, resumo,
 * aviso de revisão médica, sumário, tópicos, perguntas frequentes e referências — sem
 * precisar publicar. É uma prévia de conteúdo (o visual final é o do site).
 */

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "");
const API_VERSION = "2026-11-01";

type ImageValue = TypedObject & { alt?: string; caption?: string; asset?: { _ref?: string } };

const prose = { fontSize: 16, lineHeight: 1.75, margin: 0 } as const;

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p style={prose}>{children}</p>,
    h3: ({ children }) => <h3 style={{ fontSize: 19, margin: "8px 0 0" }}>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote style={{ ...prose, borderLeft: "3px solid #b9a690", paddingLeft: 16, fontStyle: "italic" }}>
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul style={{ ...prose, paddingLeft: 24 }}>{children}</ul>,
    number: ({ children }) => <ol style={{ ...prose, paddingLeft: 24 }}>{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => (
      <a href={(value as { href?: string })?.href} target="_blank" rel="noreferrer">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      const img = value as ImageValue;
      if (!img.asset?._ref) return null;
      return (
        <figure style={{ margin: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- prévia dentro do Studio */}
          <img
            src={urlFor(img).width(1200).url()}
            alt={img.alt ?? ""}
            style={{ width: "100%", height: "auto", borderRadius: 12 }}
          />
          {img.caption && (
            <figcaption style={{ fontSize: 13, opacity: 0.7, marginTop: 6 }}>{img.caption}</figcaption>
          )}
          {!img.alt && (
            <Text size={1} style={{ color: "var(--card-badge-critical-fg-color, #c00)" }}>
              ⚠ Imagem sem texto alternativo
            </Text>
          )}
        </figure>
      );
    },
  },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Stack gap={4}>
      <Heading as="h2" size={2}>
        {title}
      </Heading>
      {children}
    </Stack>
  );
}

function useAreaTitle(ref?: string) {
  const client = useClient({ apiVersion: API_VERSION });
  const [title, setTitle] = useState<string | null>(null);
  useEffect(() => {
    if (!ref) return;
    let active = true;
    client
      .fetch<string | null>(`*[_id in [$id, "drafts." + $id]][0].title`, { id: ref })
      .then((t) => active && setTitle(t))
      .catch(() => active && setTitle(null));
    return () => {
      active = false;
    };
  }, [client, ref]);
  return ref ? title : null;
}

export const ArticlePreview: UserViewComponent = ({ document }) => {
  const doc = (document.displayed ?? {}) as ArticleDoc;
  const areaTitle = useAreaTitle(doc.area?._ref);
  const topics = doc.sections ?? [];
  const faq = (doc.faq ?? []).filter((f) => f.question || f.answer);
  const refs = (doc.references ?? []).filter((r) => r.label);
  const reviewed = doc.medicalReviewStatus === "revisado";
  const slug = doc.slug?.current;
  const isPublished = Boolean(document.published);
  const hasDraft = Boolean(document.draft);
  const liveUrl = SITE_URL && slug && isPublished ? `${SITE_URL}/artigos/${slug}` : null;

  return (
    <Container width={2} paddingX={4} paddingY={5}>
      <Stack gap={5}>
        <Flex gap={2} wrap="wrap" align="center">
          <Badge tone={isPublished ? "positive" : "caution"}>{isPublished ? "Publicado" : "Ainda não publicado"}</Badge>
          {isPublished && hasDraft && <Badge tone="caution">Alterações não publicadas</Badge>}
          <Badge tone={reviewed ? "positive" : "caution"}>{reviewed ? "Revisado" : "Revisão pendente"}</Badge>
          <Box flex={1} />
          {liveUrl && (
            <Button
              as="a"
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              mode="ghost"
              icon={LaunchIcon}
              text="Abrir no site"
            />
          )}
        </Flex>

        <ChecklistSummary checks={articleChecks(doc)} />

        <Card padding={[4, 5]} radius={3} border>
          <Stack gap={5}>
            <Stack gap={4}>
              <Text size={1} muted>
                {areaTitle ?? "Sem área de atuação"}
              </Text>
              <Heading as="h1" size={4}>
                {doc.title || "Artigo sem título"}
              </Heading>
              {doc.excerpt && (
                <Text size={3} muted>
                  {doc.excerpt}
                </Text>
              )}
              <Flex gap={2} wrap="wrap">
                <Badge>{readingMinutes(doc)} min de leitura</Badge>
                <Badge>
                  {topics.length} {topics.length === 1 ? "tópico" : "tópicos"}
                </Badge>
                {slug && <Badge tone="neutral">/artigos/{slug}</Badge>}
              </Flex>
            </Stack>

            <Card padding={3} radius={2} tone="transparent" border>
              <Stack gap={2}>
                {reviewed ? (
                  <>
                    {doc.datePublished && <Text size={1}>Publicado em: {formatBR(doc.datePublished)}</Text>}
                    {doc.dateModified && doc.dateModified !== doc.datePublished && (
                      <Text size={1}>Última atualização: {formatBR(doc.dateModified)}</Text>
                    )}
                    <Text size={1}>
                      Revisão médica — Dra. Marcela Verbena
                      {doc.medicalReviewDate ? ` — revisado em ${formatBR(doc.medicalReviewDate)}` : ""}.
                    </Text>
                  </>
                ) : (
                  <Text size={1}>Conteúdo em revisão editorial e médica.</Text>
                )}
              </Stack>
            </Card>

            {topics.length > 1 && (
              <Stack gap={3}>
                <Text size={1} weight="semibold">
                  Neste artigo
                </Text>
                <Stack as="ol" gap={2} style={{ margin: 0, paddingLeft: 20 }}>
                  {topics.map((t, i) => (
                    <Text as="li" key={t._key ?? i} size={1}>
                      {t.heading || "Tópico sem título"}
                    </Text>
                  ))}
                </Stack>
              </Stack>
            )}

            {topics.map((t, i) => {
              const quick = isQuickAnswer(t.heading);
              return (
                <Card
                  key={t._key ?? i}
                  padding={quick ? 4 : 0}
                  radius={3}
                  tone={quick ? "positive" : "default"}
                >
                  <Stack gap={4}>
                    <Heading as="h2" size={quick ? 1 : 2}>
                      {!quick && <span style={{ opacity: 0.45, marginRight: 8 }}>{String(i + 1).padStart(2, "0")}</span>}
                      {t.heading || "Tópico sem título"}
                    </Heading>
                    {t.content?.length ? (
                      <Stack gap={4}>
                        <PortableText value={t.content as TypedObject[]} components={components} />
                      </Stack>
                    ) : (
                      <Text size={1} muted>
                        (sem texto)
                      </Text>
                    )}
                  </Stack>
                </Card>
              );
            })}

            {faq.length > 0 && (
              <Section title="Perguntas frequentes">
                {faq.map((f, i) => (
                  <Card key={f._key ?? i} padding={4} radius={2} border>
                    <Stack gap={3}>
                      <Text size={2} weight="semibold">
                        {f.question || "(pergunta vazia)"}
                      </Text>
                      <Text size={2} muted>
                        {f.answer || "(sem resposta)"}
                      </Text>
                    </Stack>
                  </Card>
                ))}
              </Section>
            )}

            {refs.length > 0 && (
              <Section title="Referências científicas">
                <Stack as="ol" gap={3} style={{ margin: 0, paddingLeft: 20 }}>
                  {refs.map((r, i) => (
                    <Text as="li" key={r._key ?? i} size={1}>
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noreferrer">
                          {r.label}
                        </a>
                      ) : (
                        r.label
                      )}
                    </Text>
                  ))}
                </Stack>
              </Section>
            )}

            <Text size={1} muted>
              Conteúdo educativo. Não substitui consulta, diagnóstico, prescrição ou tratamento individualizado.
            </Text>
          </Stack>
        </Card>
      </Stack>
    </Container>
  );
};
