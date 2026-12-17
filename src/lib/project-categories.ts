import type { LucideIcon } from "lucide-react";
import { icons } from "@/lib/icons";

/**
 * Single source of truth for project categories.
 *
 * Adding a category = add it to `PROJECT_CATEGORIES` and give it a visual in
 * `categoryVisuals` (TypeScript will remind you). The filter bar and the
 * `ProjectCategory` type both derive from this list.
 */
export const PROJECT_CATEGORIES = [
  "Web Dev",
  "Mobile",
  "UI/UX",
  "Research",
  "Business",
  "Infrastructure",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_FILTERS = ["All", ...PROJECT_CATEGORIES] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export type CategoryVisual = {
  icon: LucideIcon;
  headerClass: string;
  accentTextClass: string;
  badgeClass: string;
  hoverBorderClass: string;
  hoverShadowClass: string;
  panelClass: string;
  /** Accent colour used by generated cover images (scripts/covers). */
  coverAccent: string;
};

export const categoryVisuals: Record<ProjectCategory, CategoryVisual> = {
  "Web Dev": {
    icon: icons.Server,
    headerClass: "bg-linear-to-r from-sky-500/15 via-sky-500/5 to-transparent",
    accentTextClass: "text-sky-600 dark:text-sky-400",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    hoverBorderClass: "hover:border-sky-500/50",
    hoverShadowClass: "hover:shadow-sky-500/10",
    panelClass: "border-sky-500/20 bg-sky-500/5",
    coverAccent: "#0ea5e9",
  },
  Mobile: {
    icon: icons.Smartphone,
    headerClass:
      "bg-linear-to-r from-violet-500/15 via-violet-500/5 to-transparent",
    accentTextClass: "text-violet-600 dark:text-violet-400",
    badgeClass:
      "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
    hoverBorderClass: "hover:border-violet-500/50",
    hoverShadowClass: "hover:shadow-violet-500/10",
    panelClass: "border-violet-500/20 bg-violet-500/5",
    coverAccent: "#8b5cf6",
  },
  "UI/UX": {
    icon: icons.Palette,
    headerClass:
      "bg-linear-to-r from-rose-500/15 via-rose-500/5 to-transparent",
    accentTextClass: "text-rose-600 dark:text-rose-400",
    badgeClass:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    hoverBorderClass: "hover:border-rose-500/50",
    hoverShadowClass: "hover:shadow-rose-500/10",
    panelClass: "border-rose-500/20 bg-rose-500/5",
    coverAccent: "#f43f5e",
  },
  Research: {
    icon: icons.FlaskConical,
    headerClass:
      "bg-linear-to-r from-emerald-500/15 via-emerald-500/5 to-transparent",
    accentTextClass: "text-emerald-600 dark:text-emerald-400",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    hoverBorderClass: "hover:border-emerald-500/50",
    hoverShadowClass: "hover:shadow-emerald-500/10",
    panelClass: "border-emerald-500/20 bg-emerald-500/5",
    coverAccent: "#10b981",
  },
  Business: {
    icon: icons.BriefcaseBusiness,
    headerClass:
      "bg-linear-to-r from-amber-500/20 via-amber-500/5 to-transparent",
    accentTextClass: "text-amber-600 dark:text-amber-400",
    badgeClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    hoverBorderClass: "hover:border-amber-500/50",
    hoverShadowClass: "hover:shadow-amber-500/10",
    panelClass: "border-amber-500/20 bg-amber-500/5",
    coverAccent: "#f59e0b",
  },
  Infrastructure: {
    icon: icons.Server,
    headerClass:
      "bg-linear-to-r from-indigo-500/15 via-indigo-500/5 to-transparent",
    accentTextClass: "text-indigo-600 dark:text-indigo-400",
    badgeClass:
      "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
    hoverBorderClass: "hover:border-indigo-500/50",
    hoverShadowClass: "hover:shadow-indigo-500/10",
    panelClass: "border-indigo-500/20 bg-indigo-500/5",
    coverAccent: "#6366f1",
  },
};
