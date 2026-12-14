import React from "react";
import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  to: string;
  onClick?: () => void;
  isCollapsed?: boolean;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, to, onClick, isCollapsed }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      title={isCollapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
          isActive
            ? "bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))]"
            : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))]",
          isCollapsed && "md:justify-center md:px-0 md:py-2.5"
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              className="absolute inset-y-1.5 left-0 w-[3px] rounded-r-full bg-brand-gradient"
              aria-hidden="true"
            />
          )}
          <Icon
            size={18}
            strokeWidth={isActive ? 2.25 : 2}
            className={cn(
              "shrink-0 transition-transform duration-150 group-hover:scale-105",
              isActive ? "text-[hsl(var(--primary))]" : ""
            )}
          />
          <span className={cn("truncate", isCollapsed && "md:sr-only")}>{label}</span>
        </>
      )}
    </NavLink>
  );
};
