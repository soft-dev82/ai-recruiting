import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, LogOut, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/features/auth";
import { getInitials, getRoleLabel } from "@/shared/utils/user";
import { cn } from "@/shared/utils/cn";

interface UserMenuProps {
  onLogout: () => void;
}

export const UserMenu: React.FC<UserMenuProps> = ({ onLogout }) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const initials = getInitials(user?.name, user?.email);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 rounded-full border border-transparent p-1 pr-1 transition-colors hover:border-[hsl(var(--border))] hover:bg-[hsl(var(--card))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] sm:pr-2.5",
          isOpen && "border-[hsl(var(--border))] bg-[hsl(var(--card))]"
        )}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="User menu"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-xs font-semibold text-white ring-2 ring-[hsl(var(--card))]">
          {initials}
        </span>
        <span className="hidden max-w-[9rem] truncate text-sm font-medium sm:block">
          {user?.name || "User"}
        </span>
        <ChevronDown
          className={cn(
            "hidden h-4 w-4 text-[hsl(var(--muted-foreground))] transition-transform sm:block",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 z-50 mt-2 w-64 origin-top-right overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--popover))] shadow-lg animate-in fade-in zoom-in-95 slide-in-from-top-2"
          role="menu"
        >
          <div className="flex items-center gap-3 border-b border-[hsl(var(--border))] px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-semibold text-white">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[hsl(var(--foreground))]">
                {user?.name || "User"}
              </p>
              <p className="truncate text-xs text-[hsl(var(--muted-foreground))]">
                {user?.email || "No email"}
              </p>
              <span className="mt-1 inline-flex rounded-full bg-[hsl(var(--accent))] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[hsl(var(--accent-foreground))]">
                {getRoleLabel(user?.role)}
              </span>
            </div>
          </div>
          <div className="p-1.5">
            <Link
              to="/settings"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--secondary))] focus:bg-[hsl(var(--secondary))] focus:outline-none"
              role="menuitem"
            >
              <Settings size={16} className="text-[hsl(var(--muted-foreground))]" />
              <span>Settings</span>
            </Link>
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[hsl(var(--destructive))] transition-colors hover:bg-[hsl(var(--destructive)/0.08)] focus:bg-[hsl(var(--destructive)/0.08)] focus:outline-none"
              role="menuitem"
            >
              <LogOut size={16} />
              <span>Log out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
