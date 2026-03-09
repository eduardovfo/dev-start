import { Card } from "./Card";

interface EmptyStateProps {
  message?: string;
}

const defaultMessage = "Nenhum resultado encontrado. Tente outro filtro ou busca.";

const EmptyIcon = () => (
  <svg
    className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-600"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

export function EmptyState({ message = defaultMessage }: EmptyStateProps) {
  return (
    <Card className="py-10 text-center sm:py-12">
      <EmptyIcon />
      <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
        {message}
      </p>
    </Card>
  );
}
