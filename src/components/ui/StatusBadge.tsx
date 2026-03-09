import { Badge } from "./Badge";

interface StatusBadgeProps {
  status: "completed" | "pending";
  className?: string;
}

const labels = {
  completed: "Concluído",
  pending: "Pendente",
} as const;

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  return (
    <Badge
      variant={status === "completed" ? "success" : "default"}
      className={className}
    >
      {labels[status]}
    </Badge>
  );
}
