/**
 * Copia texto para a área de transferência.
 * Retorna true se ok, false em caso de falha (ex.: sem permissão).
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
