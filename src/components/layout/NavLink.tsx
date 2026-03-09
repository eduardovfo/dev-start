"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  label: string;
  icon?: string;
  onClick?: () => void;
  className?: string;
  showLabel?: boolean;
}

export function NavLink({
  href,
  label,
  icon,
  onClick,
  className = "",
  showLabel = true,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const base =
    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2";
  const active =
    "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300";
  const inactive =
    "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${base} ${isActive ? active : inactive} ${className}`}
    >
      {icon && <span aria-hidden>{icon}</span>}
      {showLabel && <span className="truncate">{label}</span>}
    </Link>
  );
}
