import type { StringInputProps, TextInputProps } from "sanity";

/**
 * Campo de texto com contador de caracteres abaixo (ex.: "52/60").
 * Fica vermelho acima do limite recomendado. O limite em si é validado como AVISO
 * (rule.max(n).warning()), então a cliente consegue publicar mesmo assim.
 */
export function withCharCount(max: number) {
  function CharCountInput(props: StringInputProps | TextInputProps) {
    const length = typeof props.value === "string" ? props.value.length : 0;
    const over = length > max;
    return (
      <div style={{ display: "grid", gap: 6 }}>
        {/* renderDefault desenha o campo padrão do Studio. */}
        {props.renderDefault(props as StringInputProps)}
        <div
          style={{
            fontSize: 12,
            textAlign: "right",
            color: over ? "#d92d20" : "#6b7280",
          }}
        >
          {length}/{max} caracteres{over ? " — acima do recomendado para o Google" : ""}
        </div>
      </div>
    );
  }
  return CharCountInput;
}
