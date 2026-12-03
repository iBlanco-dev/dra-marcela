/**
 * Reduz a imagem no navegador antes de enviar (lado maior até 2400 px, JPEG/WebP ~85%).
 * Mantém o envio abaixo do limite das funções da Vercel (4,5 MB) e acelera o upload.
 * GIF/SVG e imagens pequenas seguem como estão.
 */
const MAX_SIDE = 2400;

export async function prepareImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) throw new Error("Escolha um arquivo de imagem (JPG, PNG ou WebP).");
  if (/gif|svg/.test(file.type)) {
    if (file.size > 4 * 1024 * 1024) throw new Error("Imagem grande demais (máx. 4 MB).");
    return file;
  }
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1.5 * 1024 * 1024) {
    bitmap.close();
    return file;
  }
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const type = file.type === "image/png" ? "image/webp" : "image/jpeg";
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));
  if (!blob) return file;
  const name = file.name.replace(/\.[a-z0-9]+$/i, "") + (type === "image/webp" ? ".webp" : ".jpg");
  return new File([blob], name, { type });
}
