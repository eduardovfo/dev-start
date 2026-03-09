interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
}

/**
 * Barra de progresso (0–100 ou value/max).
 * value e max em número; se max omitido, value é tratado como percentual (0–100).
 */
export function ProgressBar({
  value,
  max = 100,
  className = "",
}: ProgressBarProps) {
  const percentage = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div
      className={`h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-600 sm:h-2 ${className}`}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-emerald-500 transition-[width] duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
