import { CheckmarkCircleIcon } from "@sanity/icons/CheckmarkCircle";
import { ErrorOutlineIcon } from "@sanity/icons/ErrorOutline";
import { WarningOutlineIcon } from "@sanity/icons/WarningOutline";
import { Badge, Box, Card, Container, Flex, Heading, Stack, Text } from "@sanity/ui";
import type { UserViewComponent } from "sanity/structure";
import { articleChecks, summarize, type ArticleDoc, type Check, type CheckLevel } from "../lib/articleChecks";

/**
 * Aba “Checklist” do artigo: tudo o que precisa estar pronto antes de publicar,
 * calculado em tempo real a partir do rascunho (ver sanity/lib/articleChecks.ts).
 */

const TONE: Record<CheckLevel, "positive" | "caution" | "critical"> = {
  ok: "positive",
  warning: "caution",
  error: "critical",
};

const ICON: Record<CheckLevel, typeof CheckmarkCircleIcon> = {
  ok: CheckmarkCircleIcon,
  warning: WarningOutlineIcon,
  error: ErrorOutlineIcon,
};

export function ChecklistSummary({ checks }: { checks: Check[] }) {
  const { errors, warnings, ok } = summarize(checks);
  const tone = errors ? "critical" : warnings ? "caution" : "positive";
  const message = errors
    ? `${errors} ${errors === 1 ? "item impede" : "itens impedem"} uma boa publicação.`
    : warnings
      ? "Pronto para publicar — há sugestões de melhoria."
      : "Tudo pronto para publicar.";
  return (
    <Card padding={4} radius={3} tone={tone} border>
      <Stack gap={3}>
        <Text size={2} weight="semibold">
          {message}
        </Text>
        <Flex gap={2} wrap="wrap">
          <Badge tone="critical">{errors} para corrigir</Badge>
          <Badge tone="caution">{warnings} sugestões</Badge>
          <Badge tone="positive">{ok} ok</Badge>
        </Flex>
      </Stack>
    </Card>
  );
}

function CheckRow({ check }: { check: Check }) {
  const Icon = ICON[check.level];
  return (
    <Card padding={3} radius={2} tone={check.level === "ok" ? "default" : TONE[check.level]}>
      <Flex gap={3} align="flex-start">
        <Text size={2}>
          <Icon />
        </Text>
        <Stack gap={2} flex={1}>
          <Text size={1} weight={check.level === "ok" ? "regular" : "semibold"}>
            {check.label}
          </Text>
          {check.hint && (
            <Text size={1} muted>
              {check.hint}
            </Text>
          )}
        </Stack>
      </Flex>
    </Card>
  );
}

export const ArticleChecklist: UserViewComponent = ({ document }) => {
  const doc = (document.displayed ?? {}) as ArticleDoc;
  const checks = articleChecks(doc);
  const groups = [...new Set(checks.map((c) => c.group))];

  return (
    <Container width={1} paddingX={4} paddingY={5}>
      <Stack gap={5}>
        <Stack gap={3}>
          <Heading size={2}>Checklist de publicação</Heading>
          <Text size={1} muted>
            Atualiza enquanto você edita. Itens vermelhos deixam o artigo incompleto no site; amarelos são
            recomendações de qualidade e SEO.
          </Text>
        </Stack>
        <ChecklistSummary checks={checks} />
        {groups.map((group) => (
          <Stack key={group} gap={2}>
            <Box paddingBottom={1}>
              <Text size={1} weight="semibold" muted>
                {group.toUpperCase()}
              </Text>
            </Box>
            {checks
              .filter((c) => c.group === group)
              .map((c) => (
                <CheckRow key={c.id} check={c} />
              ))}
          </Stack>
        ))}
      </Stack>
    </Container>
  );
};
