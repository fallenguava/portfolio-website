"use client";

import { useState } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProjectDialog } from "@/components/projects/project-dialog";
import { ProjectMedia } from "@/components/projects/project-media";
import { TechStackBadges } from "@/components/projects/tech-stack-badges";
import { categoryVisuals } from "@/lib/project-categories";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  /** Larger card with more detail, for the featured row. */
  variant?: "default" | "featured";
  /** Load the preview eagerly (use for cards above the fold). */
  priority?: boolean;
}

export function ProjectCard({
  project,
  variant = "default",
  priority = false,
}: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const visual = categoryVisuals[project.category];
  const CategoryIcon = visual.icon;
  const featured = variant === "featured";

  return (
    <>
      <article
        className={cn(
          "group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2",
          visual.hoverBorderClass,
          visual.hoverShadowClass,
        )}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} details`}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return; // e.g. the "Visit site" link
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <div className="relative">
          <ProjectMedia
            image={project.image}
            video={project.video}
            alt={`${project.title} preview`}
            priority={priority}
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 560px"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
            }
            className="aspect-16/10 border-b border-border/60 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
            <Badge
              variant="outline"
              className={cn(
                "gap-1.5 font-medium shadow-sm",
                visual.badgeClass,
                "bg-background/90 backdrop-blur-sm",
              )}
            >
              <CategoryIcon className="h-3.5 w-3.5" />
              {project.category}
            </Badge>
            {project.liveUrl && (
              <Badge
                variant="outline"
                className="gap-1.5 border-emerald-500/30 bg-background/90 font-medium text-emerald-700 shadow-sm backdrop-blur-sm dark:text-emerald-300"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Live
              </Badge>
            )}
          </div>
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col",
            featured ? "gap-3 p-6" : "gap-2 p-5",
          )}
        >
          <h3
            className={cn(
              "line-clamp-1 font-semibold leading-snug transition-colors",
              featured ? "text-xl" : "text-lg",
              visual.accentTextClass,
            )}
          >
            {project.title}
          </h3>
          <p
            className={cn(
              "text-sm leading-relaxed text-muted-foreground",
              featured ? "line-clamp-3" : "line-clamp-2",
            )}
          >
            {project.shortDescription}
          </p>

          <div className="mt-auto space-y-3 pt-2">
            <TechStackBadges
              items={project.techStack}
              limit={featured ? 5 : 3}
              compact
            />
            <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-3 text-xs">
              <span className="text-muted-foreground">
                {project.techStack.length} technologies
              </span>
              <div className="flex items-center gap-3">
                {featured && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Visit site
                  </a>
                )}
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 font-medium",
                    visual.accentTextClass,
                  )}
                >
                  View details
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>

      <ProjectDialog project={project} open={open} onOpenChange={setOpen} />
    </>
  );
}
