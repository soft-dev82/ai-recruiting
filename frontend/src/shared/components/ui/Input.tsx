import * as React from "react";
import { cn } from "@/shared/utils/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 py-2 w-full rounded-lg border border-[hsl(var(--input))] bg-[hsl(var(--card))] px-3 text-sm text-[hsl(var(--foreground))] shadow-xs transition-[border-color,box-shadow] duration-150 placeholder:text-[hsl(var(--muted-foreground)/0.8)] hover:border-[hsl(var(--muted-foreground)/0.45)] focus-visible:outline-none focus-visible:border-[hsl(var(--primary))] focus-visible:ring-4 focus-visible:ring-[hsl(var(--ring)/0.15)] disabled:cursor-not-allowed disabled:bg-[hsl(var(--muted))] disabled:opacity-60 aria-invalid:border-[hsl(var(--destructive))] aria-invalid:focus-visible:ring-[hsl(var(--destructive)/0.15)] file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
