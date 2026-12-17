"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { ExpandableSection } from "@/components/shared/expandable-section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { projects, sectionCopy } from "@/content";
import type { ProjectFilter as Filter } from "@/lib/project-categories";
import type { Project } from "@/types/portfolio";

/** Filters that have at least one project ("All" always does). */
const availableFilters = new Set<Filter>([
  "All",
  ...projects.map((project) => project.category),
]);

const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const showAll = activeFilter === "All";

  const gridProjects = useMemo(
    () =>
      showAll
        ? otherProjects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter, showAll],
  );

  return (
    <SectionShell
      id="projects"
      heading={sectionCopy.projects}
      headingClassName="mb-12 text-center"
      className="border-t border-border/40 bg-muted/20"
      panelClassName="bg-card/65"
    >
      <ScrollReveal delay={0.1}>
        <div className="mb-10">
          <ProjectFilter
            active={activeFilter}
            onChange={setActiveFilter}
            available={availableFilters}
          />
        </div>
      </ScrollReveal>

      {showAll && featuredProjects.length > 0 && (
        <div className="mb-14">
          <GroupLabel icon>Featured</GroupLabel>
          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <ScrollReveal
                key={project.id}
                delay={index * 0.06}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  variant="featured"
                  priority={index < 2}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}

      {showAll && <GroupLabel>More projects</GroupLabel>}
      <ExpandableSection
        key={activeFilter}
        collapsedHeight={showAll ? 820 : 1100}
        label="Projects"
      >
        <ProjectGrid projects={gridProjects} />
        {gridProjects.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">
              No projects found in this category.
            </p>
          </div>
        )}
      </ExpandableSection>
    </SectionShell>
  );
}

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <ScrollReveal
          key={project.id}
          delay={(index % 3) * 0.05}
          className="h-full"
        >
          <ProjectCard project={project} />
        </ScrollReveal>
      ))}
    </div>
  );
}

function GroupLabel({
  children,
  icon = false,
}: {
  children: React.ReactNode;
  icon?: boolean;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        {icon && <Sparkles className="h-4 w-4 text-amber-500" />}
        {children}
      </h3>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
