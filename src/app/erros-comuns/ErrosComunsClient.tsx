"use client";

import { useState, useMemo } from "react";
import type { CommonError } from "@/types";
import { ErrorCard } from "@/components/errors/ErrorCard";
import { FilterSearch } from "@/components/ui/FilterSearch";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProfileFilterToggle } from "@/components/ProfileFilterToggle";
import { useProfile } from "@/hooks/useProfile";
import {
  getErrorCategoryLabels,
  getErrorCategoryOrder,
} from "@/lib/repositories";

const ALL_CATEGORIES = "all";

interface ErrosComunsClientProps {
  errors: CommonError[];
}

function filterErrors(
  errors: CommonError[],
  search: string,
  category: string,
  categoryLabels: Record<string, string>
): CommonError[] {
  const q = search.trim().toLowerCase();
  const bySearch = q
    ? errors.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.cause.toLowerCase().includes(q) ||
          (categoryLabels[e.category] ?? "").toLowerCase().includes(q)
      )
    : errors;
  const byCategory =
    category === ALL_CATEGORIES
      ? bySearch
      : bySearch.filter((e) => e.category === category);
  return byCategory;
}

export function ErrosComunsClient({ errors }: ErrosComunsClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const categoryLabels = getErrorCategoryLabels();
  const categoryOrder = getErrorCategoryOrder();

  const filteredErrors = useMemo(
    () => filterErrors(errors, search, category, categoryLabels),
    [errors, search, category, categoryLabels]
  );

  const categoryOptions = useMemo(
    () => [
      { value: ALL_CATEGORIES, label: "Todas as categorias" },
      ...categoryOrder.map((value) => ({
        value,
        label: categoryLabels[value],
      })),
    ],
    [categoryOrder, categoryLabels]
  );

  return (
    <div className="space-y-6">
      <FilterSearch
        searchValue={search}
        onSearchChange={setSearch}
        categoryValue={category}
        onCategoryChange={setCategory}
        categories={categoryOptions}
        searchPlaceholder="Buscar por título..."
        searchAriaLabel="Buscar erros por título"
        selectId="error-category-filter"
        selectAriaLabel="Filtrar por categoria"
      />

      {filteredErrors.length === 0 ? (
        <EmptyState message="Nenhum erro encontrado. Tente outro termo ou categoria." />
      ) : (
        <ul className="space-y-4 sm:space-y-5">
          {filteredErrors
            .map((error) => (
              <li key={error.id}>
                <ErrorCard
                  error={error}
                  categoryLabel={categoryLabels[error.category]}
                />
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
