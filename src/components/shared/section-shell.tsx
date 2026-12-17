import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import type { SectionCopy } from "@/types/portfolio";

interface SectionShellProps {
  id: string;
  heading: SectionCopy;
  children: React.ReactNode;
  /** Extra classes for the outer <section> (background, borders, …). */
  className?: string;
  /** Extra classes for the rounded panel. */
  panelClassName?: string;
  headingClassName?: string;
}

/**
 * Standard page section: anchor target, centered container, rounded panel and
 * an animated heading. Every content section on the home page uses this.
 */
export function SectionShell({
  id,
  heading,
  children,
  className,
  panelClassName,
  headingClassName = "mb-16 text-center",
}: SectionShellProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20", className)}>
      <Container>
        <div
          className={cn(
            "rounded-3xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:p-10",
            panelClassName,
          )}
        >
          <ScrollReveal>
            <SectionHeading
              className={headingClassName}
              eyebrow={heading.eyebrow}
              title={heading.title}
              description={heading.description}
            />
          </ScrollReveal>
          {children}
        </div>
      </Container>
    </section>
  );
}
