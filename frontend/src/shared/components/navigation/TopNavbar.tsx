import React from "react";
import { CalendarDays, ChevronRight, Menu, PanelLeft } from "lucide-react";
import { UserMenu } from "./UserMenu";
import { useLocation } from "react-router-dom";
import { NAV_ITEMS } from "@/shared/config/navigation";

interface TopNavbarProps {
  onOpenMobileMenu: () => void;
  onToggleDesktopSidebar: () => void;
  onLogout: () => void;
  menuButtonRef?: React.RefObject<HTMLButtonElement | null>;
}

const iconButton =
  "rounded-lg p-2 text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]";

export const TopNavbar: React.FC<TopNavbarProps> = ({ onOpenMobileMenu, onToggleDesktopSidebar, onLogout, menuButtonRef }) => {
  const location = useLocation();
  const currentItem = NAV_ITEMS.find((item) => location.pathname.startsWith(item.to));
  const title = currentItem ? currentItem.label : "ARAS Platform";
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="glass sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-4 border-b border-[hsl(var(--border)/0.8)] px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          ref={menuButtonRef as React.RefObject<HTMLButtonElement>}
          onClick={onOpenMobileMenu}
          className={`${iconButton} md:hidden`}
          aria-label="Open mobile menu"
        >
          <Menu size={20} />
        </button>

        <button
          onClick={onToggleDesktopSidebar}
          className={`${iconButton} hidden md:inline-flex`}
          aria-label="Toggle desktop sidebar"
        >
          <PanelLeft size={18} />
        </button>

        <div className="hidden h-5 w-px bg-[hsl(var(--border))] md:block" aria-hidden="true" />

        <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1.5 text-sm sm:flex">
          {currentItem && (
            <>
              <span className="text-[hsl(var(--muted-foreground))]">{currentItem.section}</span>
              <ChevronRight className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground)/0.6)]" aria-hidden="true" />
            </>
          )}
          <h1 className="truncate font-semibold tracking-tight">{title}</h1>
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1 text-xs font-medium text-[hsl(var(--muted-foreground))] lg:inline-flex">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {today}
        </span>
        <UserMenu onLogout={onLogout} />
      </div>
    </header>
  );
};
