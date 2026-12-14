import React, { useContext, useRef, useEffect } from "react";
import { Sparkles, X } from "lucide-react";
import { SidebarItem } from "./SidebarItem";
import { cn } from "@/shared/utils/cn";
import { getInitials, getRoleLabel } from "@/shared/utils/user";
import { filterNavItemsByRole, NAV_ITEMS, NAV_SECTIONS } from "@/shared/config/navigation";
import { AuthContext } from "@/features/auth";
import type { UserRole } from "@/shared/types";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isDesktopCollapsed: boolean;
  userRole?: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  isDesktopCollapsed,
  userRole,
}) => {
  const sidebarRef = useRef<HTMLElement>(null);
  const authContext = useContext(AuthContext);
  const user = authContext?.user;
  const effectiveRole = userRole ?? user?.role;
  const visibleNavItems = filterNavItemsByRole(NAV_ITEMS, effectiveRole);

  useEffect(() => {
    if (!isOpen) return;

    const focusableElements = sidebarRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusableElements || focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    // Focus first element after the slide-in animation
    const timer = setTimeout(() => {
      firstElement.focus();
    }, 100);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm md:hidden animate-in fade-in"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        ref={sidebarRef}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[17rem] flex-col border-r border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-lg transition-[transform,width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:sticky md:top-0 md:h-screen md:translate-x-0 md:shadow-none",
          isOpen ? "translate-x-0" : "-translate-x-full",
          isDesktopCollapsed && "md:w-[4.75rem]"
        )}
        aria-label="Sidebar navigation"
      >
        {/* Brand */}
        <div
          className={cn(
            "flex h-16 shrink-0 items-center gap-3 px-5",
            isDesktopCollapsed ? "md:justify-center md:px-0" : "justify-between"
          )}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-md shadow-[hsl(var(--primary)/0.3)]">
              <Sparkles className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <div className={cn("min-w-0 leading-tight", isDesktopCollapsed && "md:hidden")}>
              <p className="text-[15px] font-bold tracking-tight">ARAS</p>
              <p className="truncate text-[11px] font-medium text-[hsl(var(--muted-foreground))]">
                AI Recruitment Suite
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] md:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4 pt-2">
          {NAV_SECTIONS.map((section) => {
            const items = visibleNavItems.filter((item) => item.section === section);
            if (items.length === 0) return null;
            return (
              <div key={section} className="mb-5 last:mb-0">
                <p
                  className={cn(
                    "mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[hsl(var(--muted-foreground)/0.8)]",
                    isDesktopCollapsed && "md:hidden"
                  )}
                >
                  {section}
                </p>
                {isDesktopCollapsed && (
                  <div className="mx-auto mb-2 hidden h-px w-8 bg-[hsl(var(--border))] md:block" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  {items.map((item) => (
                    <SidebarItem
                      key={item.to}
                      to={item.to}
                      icon={item.icon}
                      label={item.label}
                      isCollapsed={isDesktopCollapsed}
                      onClick={onClose}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Signed-in user */}
        {user && (
          <div className="shrink-0 border-t border-[hsl(var(--border))] p-3">
            <div
              className={cn(
                "flex items-center gap-3 rounded-xl bg-[hsl(var(--muted)/0.7)] p-2.5",
                isDesktopCollapsed && "md:justify-center md:bg-transparent md:p-0"
              )}
              title={isDesktopCollapsed ? user.name : undefined}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-semibold text-white">
                {getInitials(user.name, user.email)}
              </div>
              <div className={cn("min-w-0 leading-tight", isDesktopCollapsed && "md:hidden")}>
                <p className="truncate text-sm font-semibold">{user.name || user.email}</p>
                <p className="truncate text-xs text-[hsl(var(--muted-foreground))]">
                  {getRoleLabel(user.role)}
                </p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
