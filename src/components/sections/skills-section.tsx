import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SkillsMarquee } from "@/components/skills/skills-marquee";
import { sectionCopy } from "@/content";

export function SkillsSection() {
  return (
    <section className="border-y border-border/40 bg-muted/30 py-8">
      <Container>
        <ScrollReveal>
          <p className="mb-4 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {sectionCopy.skills.label}
          </p>
        </ScrollReveal>
        <SkillsMarquee />
      </Container>
    </section>
  );
}
