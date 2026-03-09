/**
 * Tipos compartilhados e placeholders para evolução futura.
 * Não implementar lógica de auth/admin aqui; apenas contratos.
 */

/** Placeholder: usuário autenticado (futuro) */
export interface User {
  id: string;
  email: string;
  name?: string;
}

/** Placeholder: projeto/onboarding (futuro – múltiplos projetos por equipe) */
export interface Project {
  id: string;
  name: string;
  slug?: string;
}

/** Placeholder: equipe (futuro) */
export interface Team {
  id: string;
  name: string;
  slug?: string;
}
