/** False when the user asked the OS for reduced motion; use for chart animations. */
export const CHART_ANIMATION =
  typeof window === "undefined" ||
  typeof window.matchMedia !== "function" ||
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
