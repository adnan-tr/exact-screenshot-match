import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  badge?: { text: string; tone?: "success" | "warning" | "destructive" | "info" };
  accent?: "default" | "destructive" | "warning" | "success";
}

const accentClasses: Record<NonNullable<MetricCardProps["accent"]>, string> = {
  default: "from-primary/15 to-transparent text-primary",
  destructive: "from-destructive/15 to-transparent text-destructive",
  warning: "from-warning/15 to-transparent text-warning",
  success: "from-success/15 to-transparent text-success",
};

export function MetricCard({
  label,
  value,
  icon: Icon,
  trend,
  trendLabel,
  badge,
  accent = "default",
}: MetricCardProps) {
  const positive = (trend ?? 0) >= 0;
  return (
    <Card className="overflow-hidden border-border bg-card">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {label}
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
          </div>
          <div className={cn("rounded-lg bg-gradient-to-br p-2", accentClasses[accent])}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                positive ? "text-success" : "text-destructive",
              )}
            >
              {positive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
              {Math.abs(trend)}%
            </span>
          )}
          {trendLabel && <span className="text-muted-foreground">{trendLabel}</span>}
          {badge && (
            <span
              className={cn(
                "ml-auto rounded-full px-2 py-0.5 text-[10px] font-medium",
                badge.tone === "destructive" && "bg-destructive/15 text-destructive",
                badge.tone === "warning" && "bg-warning/15 text-warning",
                badge.tone === "success" && "bg-success/15 text-success",
                (!badge.tone || badge.tone === "info") && "bg-info/15 text-info",
              )}
            >
              {badge.text}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
