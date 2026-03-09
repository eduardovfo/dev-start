 "use client";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SectionTitle } from "@/components/layout/SectionTitle";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HomeProgress } from "./HomeProgress";
import {
  getSteps,
  getCommands,
  getCommonErrors,
  getChecklistCategories,
} from "@/lib/repositories";

export default function HomePage() {
  const steps = getSteps();
  const categories = getChecklistCategories();
  const commands = getCommands();
  const commonErrors = getCommonErrors();

  const fullInstallScript = [
    "winget install Git.Git",
    "winget install OpenJS.NodeJS.LTS",
    "winget install Microsoft.VisualStudioCode",
    "winget install Docker.DockerDesktop",
    "winget install dbeaver.dbeaver",
    "winget install Microsoft.WindowsTerminal",
    "winget install Kong.Insomnia",
    "winget install EclipseAdoptium.Temurin.17.JDK",
    "",
    "choco install maven gradle -y",
  ].join("\n");

  const areaCards = [
    {
      href: "/checklist",
      title: "Ferramentas",
      description: "Programas necessários e comandos winget para instalação.",
      count: categories.length,
      countLabel: "categorias",
    },
    {
      href: "/passo-a-passo",
      title: "Passo a passo",
      description: "Etapas ordenadas para configurar o ambiente e rodar o projeto.",
      count: steps.length,
      countLabel: "etapas",
    },
    {
      href: "/comandos",
      title: "Comandos úteis",
      description: "Comandos frequentes de npm, git e desenvolvimento.",
      count: commands.length,
      countLabel: "comandos",
    },
    {
      href: "/erros-comuns",
      title: "Erros comuns",
      description: "Problemas frequentes e soluções.",
      count: commonErrors.length,
      countLabel: "erros",
    },
  ];

  const recommendedSteps = [...steps].sort((a, b) => a.order - b.order).slice(0, 4);

  return (
    <div className="space-y-10 sm:space-y-12">
      <section>
        <SectionTitle
          title="Bem-vindo ao Dev Start"
          description="Guia de onboarding para montar o ambiente de desenvolvimento, instalar ferramentas e rodar o projeto localmente. Marque o que já fez e consulte erros comuns quando precisar."
        />
      </section>

      <section>
        <HomeProgress totalSteps={steps.length} totalCategories={categories.length} />
      </section>

      <section>
        <SectionHeading>Instalação automática</SectionHeading>
        <Card className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Copie o script para instalar rapidamente as principais ferramentas.
            </p>
            <CopyButton
              text={fullInstallScript}
              label="Copiar script completo"
              className="sm:self-center"
            />
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-700 dark:text-slate-300">
            <span className="mt-0.5 text-slate-500 dark:text-slate-400" aria-hidden>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18l-6-6 6-6" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 6l6 6-6 6" />
              </svg>
            </span>
            <code className="block whitespace-pre-wrap break-words font-mono">
              {fullInstallScript}
            </code>
          </div>
        </Card>
      </section>

      <section>
        <SectionHeading>Primeiras etapas recomendadas</SectionHeading>
        <ul className="space-y-2">
          {recommendedSteps.map((step, index) => (
            <li key={step.id}>
              <Link
                href="/passo-a-passo"
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/50 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:hover:border-primary-800 dark:hover:bg-primary-900/20 sm:py-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-medium text-slate-600 dark:bg-slate-600 dark:text-slate-300">
                  {index + 1}
                </span>
                <span className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-100">
                  {step.title}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Ver passo a passo →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/passo-a-passo" className="mt-3 inline-block text-sm text-primary-600 hover:underline dark:text-primary-400">
          Ver todas as etapas
        </Link>
      </section>

      <section>
        <SectionHeading>Principais áreas</SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {areaCards.map((card) => (
            <Card
              key={card.href}
              className="h-full flex flex-col transition-shadow duration-200 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600"
            >
              <div className="flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {card.description}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
                  {card.count} {card.countLabel}
                </p>
              </div>
              {card.href === "/passo-a-passo" ? (
                <Link
                  href={card.href}
                  className="mt-auto inline-block text-sm text-primary-600 hover:underline dark:text-primary-400"
                >
                  Ver passo a passo →
                </Link>
              ) : (
                <Link href={card.href} className="mt-auto inline-block">
                  <Button variant="secondary" size="sm">Acessar</Button>
                </Link>
              )}
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
