/**
 * Camada utilitária para uso seguro do localStorage no Next.js (SSR).
 * Sempre verifica typeof window antes de acessar.
 */

function isClient(): boolean {
  return typeof window !== "undefined";
}

export function safeGetItem(key: string): string | null {
  if (!isClient()) return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSetItem(key: string, value: string): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

export function safeRemoveItem(key: string): void {
  if (!isClient()) return;
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}
