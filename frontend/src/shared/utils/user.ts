import type { UserRole } from "@/shared/types";

const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Administrator",
  recruiter: "Recruiter",
  hiring_manager: "Hiring Manager",
};

/** Up to two initials from a display name, falling back to the email. */
export function getInitials(name?: string | null, email?: string | null): string {
  const source = (name || "").trim();
  if (source) {
    const parts = source.split(/\s+/).filter(Boolean);
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase();
  }
  return (email || "U").trim().charAt(0).toUpperCase();
}

export function getRoleLabel(role?: UserRole | null): string {
  return role ? ROLE_LABELS[role] ?? role : "Member";
}
