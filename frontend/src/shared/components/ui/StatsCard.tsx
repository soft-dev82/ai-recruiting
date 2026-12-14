import * as React from "react";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "./Card";
import { cn } from "@/shared/utils/cn";

export interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon | React.ReactNode;
  trend?: {
    value: string | number;
    label?: string;
    positive?: boolean;
  };
  className?: string;
}

function renderIcon(icon?: LucideIcon | React.ReactNode): React.ReactNode {
  if (!icon) return null;
  if (React.isValidElement(icon)) return icon;
  if (typeof icon === "function" || typeof icon === "object") {
    const IconComponent = icon as LucideIcon;
    return <IconComponent className="h-5 w-5" aria-hidden="true" />;
  }
  return icon;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  description,
  icon,
  trend,
  className,
}) => {
  const renderedIcon = renderIcon(icon);

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[hsl(var(--primary)/0.06)] transition-transform duration-300 group-hover:scale-125"
        aria-hidden="true"
      />
      <CardContent className="relative p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <p className="text-[13px] font-medium leading-snug text-[hsl(var(--muted-foreground))]">
              {title}
            </p>
            <p className="text-[28px] font-bold leading-none tracking-tight text-[hsl(var(--foreground))] tabular-nums">
              {value}
            </p>
          </div>
          {renderedIcon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-md shadow-[hsl(var(--primary)/0.25)]">
              {renderedIcon}
            </div>
          )}
        </div>

        {(description || trend) && (
          <div className="mt-4 flex items-center gap-2 text-xs">
            {trend && (
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold",
                  trend.positive === false
                    ? "bg-rose-50 text-rose-700"
                    : "bg-emerald-50 text-emerald-700"
                )}
              >
                {trend.positive === false ? (
                  <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                )}
                {trend.value}
                {trend.label ? ` ${trend.label}` : ""}
              </span>
            )}
            {description && (
              <span className="truncate text-[hsl(var(--muted-foreground))]">
                {description}
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
