"use client";

import { PROJECT_FILTERS } from "@/lib/project-categories";
import type { ProjectFilter as Filter } from "@/lib/project-categories";
import { cn } from "@/lib/utils";

interface ProjectFilterProps {
  active: Filter;
  onChange: (filter: Filter) => void;
  /** Only show filters that have at least one project. */
  available?: ReadonlySet<Filter>;
}

export function ProjectFilter({ active, onChange, available }: ProjectFilterProps) {
  const filters = available
    ? PROJECT_FILTERS.filter((filter) => available.has(filter))
    : PROJECT_FILTERS;

  return (
    <div className="flex flex-wrap justify-center gap-2 rounded-2xl border border-border/60 bg-card/70 p-2 shadow-sm backdrop-blur-sm">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onChange(filter)}
          aria-pressed={active === filter}
          suppressHydrationWarning
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200",
            active === filter
              ? "border-blue-500/60 bg-blue-500 text-white shadow-md shadow-blue-500/25"
              : "border-border/70 bg-background/80 text-muted-foreground hover:border-blue-500/50 hover:bg-blue-500/5 hover:text-foreground",
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
