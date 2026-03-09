"use client";

interface FilterSearchProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  categoryValue: string;
  onCategoryChange: (value: string) => void;
  categories: { value: string; label: string }[];
  searchPlaceholder?: string;
  searchAriaLabel?: string;
  selectId?: string;
  selectAriaLabel?: string;
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500 sm:py-2";
const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white py-2.5 px-3 text-sm text-slate-800 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 sm:py-2";

const SearchIcon = () => (
  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  </span>
);

export function FilterSearch({
  searchValue,
  onSearchChange,
  categoryValue,
  onCategoryChange,
  categories,
  searchPlaceholder = "Buscar...",
  searchAriaLabel = "Buscar",
  selectId = "filter-category",
  selectAriaLabel = "Filtrar por categoria",
}: FilterSearchProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <SearchIcon />
        <input
          type="search"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className={inputClass}
          aria-label={searchAriaLabel}
        />
      </div>
      <div className="w-full sm:w-48">
        <label htmlFor={selectId} className="sr-only">
          {selectAriaLabel}
        </label>
        <select
          id={selectId}
          value={categoryValue}
          onChange={(e) => onCategoryChange(e.target.value)}
          className={selectClass}
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
