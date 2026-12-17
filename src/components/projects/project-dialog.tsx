import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { TechStackBadges } from "@/components/projects/tech-stack-badges";
import { categoryVisuals } from "@/lib/project-categories";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

interface ProjectDialogProps {
  project: Project;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDialog({
  project,
  open,
  onOpenChange,
}: ProjectDialogProps) {
  const visual = categoryVisuals[project.category];
  const CategoryIcon = visual.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl">{project.title}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {project.category}
          </DialogDescription>
        </DialogHeader>

        <ProjectGallery project={project} />

        <div
          className={cn(
            "grid gap-3 rounded-lg border p-4 text-sm sm:grid-cols-2",
            visual.panelClass,
          )}
        >
          <div>
            <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
              Category
            </p>
            <div className="flex items-center gap-2">
              <CategoryIcon className={cn("h-4 w-4", visual.accentTextClass)} />
              <p className="font-medium text-foreground">{project.category}</p>
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
              Tech Stack Size
            </p>
            <p className="font-medium text-foreground">
              {project.techStack.length} technologies
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {project.caseStudy ? (
            <ProjectCaseStudy
              caseStudy={project.caseStudy}
              category={project.category}
            />
          ) : (
            <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
              {project.longDescription}
            </p>
          )}

          <div>
            <h4 className="mb-2 text-sm font-semibold text-foreground">
              Tech Stack
            </h4>
            <TechStackBadges items={project.techStack} />
          </div>

          <ProjectLinks project={project} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) return null;

  return (
    <div className="flex gap-3 pt-2">
      {project.liveUrl && (
        <Button asChild size="sm">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-2 h-4 w-4" />
            Live Demo
          </a>
        </Button>
      )}
      {project.githubUrl && (
        <Button asChild variant="outline" size="sm">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 h-4 w-4" />
            Source Code
          </a>
        </Button>
      )}
    </div>
  );
}
