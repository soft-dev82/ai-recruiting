import * as React from "react";
import { cn } from "@/shared/utils/cn";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex min-h-[96px] py-2.5 leading-relaxed w-full rounded-lg border border-[hsl(var(--input))] bg-[hsl(var(--card))] px-3 text-sm text-[hsl(var(--foreground))] shadow-xs transition-[border-color,box-shadow] duration-150 placeholder:text-[hsl(var(--muted-foreground)/0.8)] hover:border-[hsl(var(--muted-foreground)/0.45)] focus-visible:outline-none focus-visible:border-[hsl(var(--primary))] focus-visible:ring-4 focus-visible:ring-[hsl(var(--ring)/0.15)] disabled:cursor-not-allowed disabled:bg-[hsl(var(--muted))] disabled:opacity-60 aria-invalid:border-[hsl(var(--destructive))] aria-invalid:focus-visible:ring-[hsl(var(--destructive)/0.15)]",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
