import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 border-l-4 border-l-blue-600 bg-white p-4 shadow-sm transition duration-200 hover:bg-slate-50 hover:shadow-md hover:-translate-y-0.5 hover:border-l-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-l-blue-500 dark:hover:border-l-emerald-400 sm:p-5 ${className}`}
    >
      {children}
    </div>
  );
}
