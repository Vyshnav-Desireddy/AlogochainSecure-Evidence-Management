import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, ArrowRight, AlertTriangle } from "lucide-react";
import type { Evidence } from "@shared/schema";

interface StatusBadgeProps {
  status: Evidence["status"];
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    Verified: {
      icon: CheckCircle,
      className: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
    },
    Pending: {
      icon: Clock,
      className: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    },
    Transferred: {
      icon: ArrowRight,
      className: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
    },
    Tampered: {
      icon: AlertTriangle,
      className: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
    },
  };

  const { icon: Icon, className } = config[status];

  return (
    <Badge variant="outline" className={`px-3 py-1 gap-1.5 ${className}`} data-testid={`badge-status-${status.toLowerCase()}`}>
      <Icon className="w-3 h-3" />
      <span className="text-xs font-semibold uppercase tracking-wide">{status}</span>
    </Badge>
  );
}
