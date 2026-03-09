import { type ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
}

const baseClass =
  "mb-4 text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-100 sm:mb-5";

export function SectionHeading({
  children,
  className = "",
}: SectionHeadingProps) {
  return <h2 className={`${baseClass} ${className}`}>{children}</h2>;
}
