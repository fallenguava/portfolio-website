"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Server, ServerCog, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BulletList } from "@/components/shared/bullet-list";
import { getIcon } from "@/lib/icons";
import { categoryVisuals } from "@/lib/project-categories";
import { cn } from "@/lib/utils";
import type {
  ProjectCaseStudy as CaseStudy,
  ProjectCategory,
} from "@/types/portfolio";

interface ProjectCaseStudyProps {
  caseStudy: CaseStudy;
  category: ProjectCategory;
}

/**
 * Structured case study shown in the project dialog. The "technical depth"
 * part is collapsed by default; it resets whenever the dialog closes because
 * the dialog content unmounts.
 */
export function ProjectCaseStudy({ caseStudy, category }: ProjectCaseStudyProps) {
  const [showTechnicalDepth, setShowTechnicalDepth] = useState(false);
  const visual = categoryVisuals[category];
  const accent = visual.accentTextClass;

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {caseStudy.highlights.map((highlight) => {
          const Icon = getIcon(highlight.icon, ServerCog);
          return (
            <div
              key={highlight.label}
              className={cn(
                "rounded-lg border p-3",
                highlight.emphasis === "high"
                  ? visual.panelClass
                  : "border-border/60 bg-muted/30",
              )}
            >
              <div className="mb-2 flex items-center gap-2">
                <Icon className={cn("h-4 w-4", accent)} />
                <p className="text-xs text-muted-foreground">
                  {highlight.label}
                </p>
              </div>
              <p className="text-sm font-semibold text-foreground">
                {highlight.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Panel title="Overview">
          <BulletList items={caseStudy.overview} dot="blue" />
        </Panel>
        <Panel title="Problem">
          <BulletList items={caseStudy.problem} dot="rose" />
        </Panel>
        <Panel title="Solution">
          <BulletList items={caseStudy.solution} dot="emerald" />
        </Panel>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setShowTechnicalDepth((prev) => !prev)}
        className="w-full"
      >
        {showTechnicalDepth ? (
          <>
            <ChevronUp className="mr-2 h-4 w-4" />
            Hide technical depth
          </>
        ) : (
          <>
            <ChevronDown className="mr-2 h-4 w-4" />
            View technical depth
          </>
        )}
      </Button>

      {showTechnicalDepth && (
        <div className="space-y-4">
          <div>
            <h4 className="mb-2 text-sm font-semibold text-foreground">
              {caseStudy.architecture.title}
            </h4>
            <div className="grid gap-3 md:grid-cols-2">
              {caseStudy.architecture.layers.map((layer) => (
                <IconPanel
                  key={layer.title}
                  icon={getIcon(layer.icon, Server)}
                  iconClassName={accent}
                  title={layer.title}
                  className="bg-muted/25"
                >
                  <DotlessList items={layer.items} />
                </IconPanel>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 text-sm font-semibold text-foreground">
              Key Implementations
            </h4>
            <div className="grid gap-3 md:grid-cols-2">
              {caseStudy.keyImplementations.map((implementation) => (
                <IconPanel
                  key={implementation.title}
                  icon={getIcon(implementation.icon, Workflow)}
                  iconClassName={accent}
                  title={implementation.title}
                >
                  <DotlessList items={implementation.points} className="mb-3" />
                  <p className="text-sm font-medium text-foreground">
                    Result: {implementation.result}
                  </p>
                </IconPanel>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Panel title="Achievements">
              <BulletList items={caseStudy.achievements} dot="emerald" />
            </Panel>
            <Panel title="What This Demonstrates">
              <BulletList items={caseStudy.demonstrates} dot="blue" />
            </Panel>
          </div>
        </div>
      )}
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border/60 bg-card/70 p-4">
      <h4 className="mb-2 text-sm font-semibold text-foreground">{title}</h4>
      {children}
    </div>
  );
}

function IconPanel({
  icon: Icon,
  iconClassName,
  title,
  className = "bg-card/70",
  children,
}: {
  icon: LucideIcon;
  iconClassName: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-lg border border-border/60 p-4", className)}>
      <div className="mb-2 flex items-center gap-2">
        <Icon className={cn("h-4 w-4", iconClassName)} />
        <p className="text-sm font-semibold text-foreground">{title}</p>
      </div>
      {children}
    </div>
  );
}

function DotlessList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-1 text-sm text-muted-foreground", className)}>
      {items.map((item, index) => (
        <li key={index}>• {item}</li>
      ))}
    </ul>
  );
}
