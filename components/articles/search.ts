/**
 * Normalização da busca da listagem (igual à função `h` de artigos.index-*.js):
 * NFD, remove diacríticos, minúsculas. Módulo neutro (usado no servidor e no cliente).
 */
export function normalizeSearch(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
