import * as React from "react";
import { cn } from "@/shared/utils/cn";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options?: SelectOption[];
  placeholder?: string;
}

const CHEVRON = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'><path stroke='#6b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.6' d='m6 8 4 4 4-4'/></svg>"
)}")`;

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder, children, style, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "flex h-10 cursor-pointer appearance-none bg-no-repeat py-2 pr-9 w-full rounded-lg border border-[hsl(var(--input))] bg-[hsl(var(--card))] px-3 text-sm text-[hsl(var(--foreground))] shadow-xs transition-[border-color,box-shadow] duration-150 placeholder:text-[hsl(var(--muted-foreground)/0.8)] hover:border-[hsl(var(--muted-foreground)/0.45)] focus-visible:outline-none focus-visible:border-[hsl(var(--primary))] focus-visible:ring-4 focus-visible:ring-[hsl(var(--ring)/0.15)] disabled:cursor-not-allowed disabled:bg-[hsl(var(--muted))] disabled:opacity-60 aria-invalid:border-[hsl(var(--destructive))] aria-invalid:focus-visible:ring-[hsl(var(--destructive)/0.15)]",
          className
        )}
        style={{
          backgroundImage: CHEVRON,
          backgroundPosition: "right 0.6rem center",
          backgroundSize: "1.15rem",
          ...style,
        }}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options
          ? options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))
          : children}
      </select>
    );
  }
);
Select.displayName = "Select";

export { Select };
