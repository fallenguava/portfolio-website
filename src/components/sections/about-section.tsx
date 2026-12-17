import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BulletList } from "@/components/shared/bullet-list";
import { ExpandableSection } from "@/components/shared/expandable-section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { education, experiences, sectionCopy } from "@/content";
import { cn } from "@/lib/utils";
import type { Education, Experience } from "@/types/portfolio";

export function AboutSection() {
  return (
    <SectionShell id="about" heading={sectionCopy.about}>
      <div className="mb-16">
        <SubsectionTitle
          icon={GraduationCap}
          title="Education"
          iconClassName="bg-blue-500/10 text-blue-500"
        />
        {education.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.1} className="py-2">
            <EducationCard education={item} />
          </ScrollReveal>
        ))}
      </div>

      <Separator className="mb-16" />

      <SubsectionTitle
        icon={Briefcase}
        title="Experience"
        iconClassName="bg-amber-500/10 text-amber-500"
      />
      <ExpandableSection collapsedHeight={500} label="Experiences">
        <div className="relative">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-border md:block" />
          {experiences.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.15}>
              <div className="relative mb-8 md:pl-12">
                <div className="absolute left-2.5 top-6 hidden h-3 w-3 rounded-full border-2 border-blue-500 bg-background md:block" />
                <ExperienceCard experience={item} />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </ExpandableSection>
    </SectionShell>
  );
}

function SubsectionTitle({
  icon: Icon,
  title,
  iconClassName,
}: {
  icon: LucideIcon;
  title: string;
  iconClassName: string;
}) {
  return (
    <ScrollReveal>
      <div className="mb-8 flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            iconClassName,
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">{title}</h3>
      </div>
    </ScrollReveal>
  );
}

function EducationCard({ education }: { education: Education }) {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg">{education.degree}</CardTitle>
            <p className="text-sm font-medium text-blue-500">
              {education.institution}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            {education.period}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {education.description}
        </p>
      </CardContent>
    </Card>
  );
}

function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-lg">{experience.role}</CardTitle>
            <p className="text-sm font-medium text-blue-500">
              {experience.company}
            </p>
          </div>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {experience.period}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {experience.location}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <BulletList
          items={experience.description}
          className="space-y-2"
          itemClassName="items-start leading-relaxed"
        />
        <div className="flex flex-wrap gap-2 pt-2">
          {experience.techStack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
