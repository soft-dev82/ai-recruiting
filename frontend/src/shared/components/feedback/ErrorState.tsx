import * as React from "react";
import { cn } from "@/shared/utils/cn";
import { AlertTriangle, RotateCw } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";

export interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

const ErrorState = React.forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ className, title = "Something went wrong", description = "An unexpected error occurred while loading this data.", onRetry, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-[hsl(var(--destructive)/0.2)] bg-[hsl(var(--destructive)/0.03)] p-10 text-center animate-in fade-in",
          className
        )}
        role="alert"
        {...props}
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[hsl(var(--destructive)/0.1)] ring-1 ring-[hsl(var(--destructive)/0.2)]">
          <AlertTriangle className="h-6 w-6 text-[hsl(var(--destructive))]" />
        </div>
        <h3 className="mt-5 text-base font-semibold tracking-tight text-[hsl(var(--foreground))]">{title}</h3>
        <p className="mb-4 mt-1.5 max-w-sm text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
          {description}
        </p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry} className="mt-2">
            <RotateCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
        )}
      </div>
    );
  }
);
ErrorState.displayName = "ErrorState";

export { ErrorState };
