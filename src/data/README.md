# Dados

- **`tools.ts`**, **`commands.ts`**, **`steps.ts`**, **`errors.ts`** – Dados do onboarding
  (ferramentas, comandos úteis, etapas, erros comuns). Usados pela camada de
  repositórios (`lib/repositories`). No futuro, podem ser substituídos por
  respostas da API ou por dados por projeto/equipe.

- O restante do app deve consumir dados via **`lib/repositories`**, não
  importando diretamente de `data/*.ts`.
