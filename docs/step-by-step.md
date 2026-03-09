# Step-by-step — Estrutura inicial do Dev Start

## Etapas realizadas

1. **Configuração do projeto**
   - `package.json` com Next.js 14, React 18, TypeScript, Tailwind, ESLint
   - `tsconfig.json` com path `@/*` apontando para `src/*`
   - `tailwind.config.ts` com cores primary e content em `src/`
   - `postcss.config.js` e `next.config.js`
   - `next-env.d.ts` para tipos do Next

2. **Tipos e dados mockados**
   - `src/types/index.ts`: interfaces `Tool`, `Step`, `CommonError`, `UsefulCommand`, `ProgressState`, `StepSection`
   - `src/data/tools.ts`: lista de ferramentas com comandos winget
   - `src/data/steps.ts`: passos do onboarding por seção
   - `src/data/commonErrors.ts`: erros comuns e soluções
   - `src/data/commands.ts`: comandos úteis (npm, git)

3. **Lib**
   - `src/lib/storage.ts`: getProgress, saveProgress, toggleStep, toggleTool (localStorage)
   - `src/lib/progress.ts`: getCompletedCount, getOverallPercentage (helpers para progresso)

4. **Componentes UI**
   - `Card`, `Button`, `Badge`, `CopyButton` em `src/components/ui/`

5. **Layout**
   - `Header.tsx`: logo e inclusão da navegação
   - `NavLink.tsx`: link com destaque da rota ativa (client)
   - `Navigation.tsx`: menu responsivo — desktop inline; mobile FAB + drawer inferior (client)

6. **App e páginas**
   - `src/app/layout.tsx`: layout raiz, Header, main com max-width e padding
   - `src/app/globals.css`: Tailwind + variáveis e body
   - `src/app/page.tsx`: Home com cards para Checklist, Passo a passo, Comandos, Erros comuns
   - `src/app/checklist/page.tsx` + `ChecklistPageClient.tsx`: lista de ferramentas com checkbox e persistência
   - `src/app/passo-a-passo/page.tsx` + `PassoAPassoClient.tsx`: etapas por seção com checkbox e persistência
   - `src/app/comandos/page.tsx`: comandos por categoria com botão copiar
   - `src/app/erros-comuns/page.tsx`: lista de erros com descrição e solução

## Decisões

- **Client apenas onde precisa:** leitura/escrita do localStorage e estado do menu mobile ficam em componentes "Client"; páginas que só exibem dados mockados são Server Components.
- **Uma rota por página:** Home (`/`), Checklist (`/checklist`), Passo a passo (`/passo-a-passo`), Comandos (`/comandos`), Erros comuns (`/erros-comuns`).
- **Persistência:** chave `dev-start-progress` no localStorage; objeto com `completedStepIds`, `completedToolIds` e `lastUpdated`.
- **Navegação mobile:** FAB fixo que abre drawer de baixo para cima com links; overlay para fechar.

## Arquivos criados (resumo)

| Pasta/arquivo | Função |
|---------------|--------|
| `src/app/` | Rotas, layout raiz, globals.css |
| `src/components/ui/` | Card, Button, Badge, CopyButton |
| `src/components/layout/` | Header, NavLink, Navigation |
| `src/data/` | tools, steps, commonErrors, commands |
| `src/lib/` | storage, progress |
| `src/types/` | index.ts com todas as interfaces |
