# Dev Start

Guia de onboarding para desenvolvedores no Windows: checklist de ferramentas, passo a passo de configuração, comandos úteis e erros comuns.

---

## Objetivo

Centralizar em um único lugar as informações necessárias para um dev configurar o ambiente no Windows: o que instalar (com winget, Chocolatey ou npm), em que ordem fazer as etapas, quais comandos usar no dia a dia e como resolver problemas frequentes.

---

## Funcionalidades do MVP

- **Home** — Visão geral com contagem de ferramentas, etapas, comandos e erros; links para cada área.
- **Checklist** — Lista de ferramentas por categoria (IDEs, Git, Node, Java, Docker, bancos, APIs, IA, etc.) com comandos de instalação e botão para copiar; suporte a múltiplos métodos (winget, choco, npm); progresso salvo no navegador.
- **Passo a passo** — Etapas ordenadas (instalar ferramentas, validar, configurar Git, clonar repo, rodar front/back, Docker); marcar concluído com persistência local.
- **Comandos úteis** — Comandos de validação, Git, Node, Java, Docker, WSL etc., com descrição e copiar.
- **Erros comuns** — Problemas típicos (winget não reconhecido, Node/Java não no PATH, Docker não inicia, porta em uso, WSL) com causa e passos de solução.

Persistência: progresso da checklist e do passo a passo em **localStorage** (sem backend).

---

## Stack

| Área        | Tecnologia   |
|------------|-------------|
| Framework  | Next.js 14 (App Router) |
| UI         | React 18, TypeScript    |
| Estilos    | Tailwind CSS            |
| Dados      | Arquivos TypeScript em `src/data` (mock); consumo via `src/lib/repositories` |

---

## Estrutura de pastas

```
src/
├── app/                    # Rotas e páginas (App Router)
│   ├── page.tsx            # Home
│   ├── checklist/          # Checklist de ferramentas
│   ├── passo-a-passo/      # Etapas de onboarding
│   ├── comandos/           # Comandos úteis
│   └── erros-comuns/       # Erros comuns
├── components/             # Componentes reutilizáveis
│   ├── checklist/          # ToolCard, etc.
│   ├── commands/           # CommandCard
│   ├── errors/             # ErrorCard
│   ├── steps/              # StepCard, StepProgressBar
│   ├── layout/             # Header, navegação, Container
│   └── ui/                 # Card, Button, CopyButton, Badge, etc.
├── data/                   # Dados do onboarding (fonte única)
│   ├── tools.ts            # Ferramentas e métodos de instalação
│   ├── commands.ts         # Comandos úteis por categoria
│   ├── steps.ts            # Etapas do passo a passo
│   └── errors.ts           # Erros comuns e soluções
├── lib/                    # Utilitários e acesso a dados
│   ├── repositories/       # Funções que leem de data/* (getTools, getSteps, etc.)
│   ├── storage.ts          # Persistência do progresso (checklist + etapas)
│   ├── clipboard.ts        # Copiar para área de transferência
│   └── progress.ts         # Cálculo de progresso
└── types/                  # Tipos TypeScript (Tool, Step, Command, CommonError, etc.)
```

---

## Como rodar localmente

1. **Requisitos:** Node.js LTS (recomendado 18+).

2. **Instalar dependências e subir o app:**

   ```bash
   npm install
   npm run dev
   ```

3. Abra [http://localhost:3000](http://localhost:3000) no navegador.

4. **Build para produção:**

   ```bash
   npm run build
   npm start
   ```

---

## Como editar os dados mockados

Todo o conteúdo exibido (ferramentas, etapas, comandos, erros) vem dos arquivos em **`src/data/`**. O app consome esses dados via **`src/lib/repositories`** — não é necessário alterar os repositórios para mudar textos ou itens.

| Arquivo       | Conteúdo |
|---------------|----------|
| `src/data/tools.ts`    | Lista de ferramentas: nome, descrição, categoria, obrigatório/opcional, métodos de instalação (winget, choco, npm), comando de validação, notas. Inclui ordem e labels das categorias. |
| `src/data/commands.ts`| Comandos úteis por categoria (Winget, Validação, Git, Node, Java, Docker, WSL). |
| `src/data/steps.ts`   | Etapas do passo a passo: título, descrição, seção, ordem, comandos, notas. |
| `src/data/errors.ts`  | Erros comuns: título, categoria, causa, passos de solução. |

- **Adicionar/remover ferramenta:** edite o array `tools` em `tools.ts` e, se criar nova categoria, inclua-a em `TOOL_CATEGORY_ORDER` e `TOOL_CATEGORY_LABELS`.
- **Alterar etapas:** edite o array `steps` em `steps.ts`; as seções usadas devem existir no tipo `StepSection` em `src/types/step.ts`.
- **Comandos e erros:** edite `commands.ts` e `errors.ts` seguindo os tipos em `src/types/command.ts` e `src/types/error.ts`.

Após salvar, o Next.js recarrega e as alterações aparecem na interface.

---

## Próximos passos sugeridos

- **Deploy:** Publicar em Vercel ou similar (Next.js está preparado para isso).
- **Conteúdo:** Revisar ferramentas, etapas e erros com a equipe e ajustar conforme o ambiente real (versões, comandos, links).
- **Opcional — múltiplos guias:** Se no futuro existir mais de um “projeto” ou “time”, permitir trocar de guia (ex.: dropdown) e carregar dados diferentes; isso pode ser feito mantendo arquivos em `data/` ou, se fizer sentido, com uma API simples.
- **Opcional — PWA:** Transformar em PWA para instalação no desktop e uso offline do conteúdo estático.

Mantenha o escopo MVP: evite backend, contextos globais ou camadas extras até haver necessidade real.

---

## Direitos autorais

Copyright © 2026 Eduardo Oliveira.

All rights reserved.

This software and its source code may not be copied, modified,
distributed, or used for commercial purposes without explicit permission.
