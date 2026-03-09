 "use client";
import {
  getCommands,
  getCommandCategoryOrder,
  getCommandCategoryLabels,
} from "@/lib/repositories";
import { SectionTitle } from "@/components/layout/SectionTitle";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilterSearch } from "@/components/ui/FilterSearch";
import { CommandCard } from "@/components/commands/CommandCard";
import { Badge } from "@/components/ui/Badge";
import React from "react";

export default function ComandosPage() {
  const commands = getCommands();
  const categoryOrder = getCommandCategoryOrder();
  const categoryLabels = getCommandCategoryLabels();
  const ALL_CATEGORIES = "all";
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState(ALL_CATEGORIES);

  const byCategory = categoryOrder.reduce<
    Record<string, typeof commands>
  >((acc, cat) => {
    acc[cat] = commands
      .filter((c) => c.category === cat)
      .filter((c) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.command.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.title.localeCompare(b.title));
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <SectionTitle
        title="Comandos úteis"
        description="Comandos frequentes para setup e desenvolvimento. Use o botão Copiar e cole no terminal."
        icon={
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5h16M4 12h16M4 19h16" />
          </svg>
        }
      />
      <FilterSearch
        searchValue={search}
        onSearchChange={setSearch}
        categoryValue={category}
        onCategoryChange={setCategory}
        categories={[
          { value: ALL_CATEGORIES, label: "Todas as categorias" },
          ...categoryOrder.map((value) => ({ value, label: categoryLabels[value] })),
        ]}
        searchPlaceholder="Buscar comando..."
        searchAriaLabel="Buscar comandos por título/descrição/comando"
        selectId="command-category-filter"
        selectAriaLabel="Filtrar por categoria"
      />

      {categoryOrder.map((category) => {
        const items = byCategory[category];
        if (!items?.length) return null;

        return (
          <section key={category}>
            <SectionHeading>
              <span className="flex items-center gap-2">
                <Badge variant="default">
                  {categoryLabels[category]}
                </Badge>
                <span className="font-normal text-slate-500 dark:text-slate-400">
                  {items.length} {items.length === 1 ? "comando" : "comandos"}
                </span>
              </span>
            </SectionHeading>
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {items
                .map((cmd) => (
                  <li key={cmd.id} className="h-full">
                    <CommandCard
                      command={cmd}
                    />
                  </li>
                ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
