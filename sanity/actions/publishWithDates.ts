import { useDocumentOperation, type DocumentActionComponent } from "sanity";
import { todayISO } from "../lib/dates";

/**
 * Envolve a ação padrão “Publicar” do artigo: se a data de publicação estiver vazia,
 * preenche com a data de hoje (fuso de São Paulo) antes de publicar. O resto do
 * comportamento (validação, desabilitar com erros, atalhos) é o da ação original.
 */
export function withPublishDates(original: DocumentActionComponent): DocumentActionComponent {
  const PublishWithDates: DocumentActionComponent = (props) => {
    const result = original(props);
    const { patch } = useDocumentOperation(props.id, props.type);
    if (!result) return result;
    return {
      ...result,
      onHandle: () => {
        const doc = (props.draft ?? props.published) as { datePublished?: string } | null;
        if (doc && !doc.datePublished) {
          patch.execute([{ setIfMissing: { datePublished: todayISO() } }]);
        }
        result.onHandle?.();
      },
    };
  };
  PublishWithDates.action = original.action;
  PublishWithDates.displayName = "PublishWithDates";
  return PublishWithDates;
}
