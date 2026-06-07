import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  description?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  colorClass: string; // e.g., "text-emerald-400 bg-emerald-500/10 ring-emerald-500/30"
}

export function StatsCard({
  title,
  value,
  icon,
  description,
  trend,
  trendValue,
  colorClass,
}: StatsCardProps) {
  return (
    <Card className="bg-slate-900/40 backdrop-blur-xl border-slate-800/60 overflow-hidden relative group hover:border-slate-700/80 transition-colors">
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-400">{title}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
              {trend && trendValue && (
                <span
                  className={cn(
                    "text-xs font-semibold px-2 py-0.5 rounded-full",
                    trend === "up" && "text-emerald-400 bg-emerald-500/10",
                    trend === "down" && "text-red-400 bg-red-500/10",
                    trend === "neutral" && "text-slate-400 bg-slate-500/10"
                  )}
                >
                  {trend === "up" ? "↑" : trend === "down" ? "↓" : "−"} {trendValue}
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs text-slate-500">{description}</p>
            )}
          </div>
          
          <div className={cn("p-4 rounded-2xl ring-1 shadow-lg", colorClass)}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
