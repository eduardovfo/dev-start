import { type ReactNode } from "react";

interface SectionTitleProps {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  icon?: ReactNode;
}

export function SectionTitle({
  title,
  description,
  className = "",
  icon,
}: SectionTitleProps) {
  return (
    <div className={className}>
      <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        {icon && <span aria-hidden className="inline-flex">{icon}</span>}
        <span>{title}</span>
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-7">
          {description}
        </p>
      )}
    </div>
  );
}
