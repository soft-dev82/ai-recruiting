import * as React from "react";
import { cn } from "@/shared/utils/cn";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, title, description, icon, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--card)/0.6)] p-10 text-center animate-in fade-in",
          className
        )}
        {...props}
      >
        {icon && (
          <div className="relative mx-auto">
            <div className="absolute inset-0 scale-150 rounded-full bg-[hsl(var(--primary)/0.08)] blur-xl" aria-hidden="true" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[hsl(var(--accent))] text-[hsl(var(--primary))] ring-1 ring-[hsl(var(--primary)/0.15)] [&_svg]:h-6 [&_svg]:w-6">
              {icon}
            </div>
          </div>
        )}
        <h3 className="mt-5 text-base font-semibold tracking-tight">{title}</h3>
        {description && (
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    );
  }
);
EmptyState.displayName = "EmptyState";

export { EmptyState };
