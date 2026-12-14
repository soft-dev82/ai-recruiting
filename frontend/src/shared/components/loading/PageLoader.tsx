import * as React from "react";
import { cn } from "@/shared/utils/cn";
import { LoadingSpinner } from "./LoadingSpinner";

export interface PageLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string;
}

const PageLoader = React.forwardRef<HTMLDivElement, PageLoaderProps>(
  ({ className, text = "Loading...", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex min-h-[50vh] flex-col items-center justify-center gap-3 animate-in fade-in", className)}
        role="status"
        aria-live="polite"
        aria-busy="true"
        {...props}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[hsl(var(--accent))]">
          <LoadingSpinner className="h-6 w-6" />
        </div>
        <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{text}</p>
      </div>
    );
  }
);
PageLoader.displayName = "PageLoader";

export { PageLoader };
