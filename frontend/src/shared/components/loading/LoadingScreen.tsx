import * as React from "react";
import { cn } from "@/shared/utils/cn";
import { Sparkles } from "lucide-react";
import { LoadingSpinner } from "./LoadingSpinner";

export type LoadingScreenProps = React.HTMLAttributes<HTMLDivElement>;

const LoadingScreen = React.forwardRef<HTMLDivElement, LoadingScreenProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("fixed inset-0 z-50 flex items-center justify-center bg-[hsl(var(--background))]/80 backdrop-blur-sm", className)}
        role="status"
        aria-live="polite"
        aria-busy="true"
        aria-label="Loading screen"
        {...props}
      >
        <div className="flex flex-col items-center gap-4 animate-in fade-in zoom-in-95">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute inset-0 animate-ping rounded-2xl bg-[hsl(var(--primary)/0.2)]" aria-hidden="true" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-[hsl(var(--primary)/0.3)]">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>
          <LoadingSpinner className="h-5 w-5" />
        </div>
      </div>
    );
  }
);
LoadingScreen.displayName = "LoadingScreen";

export { LoadingScreen };
