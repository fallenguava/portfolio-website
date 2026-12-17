import Image from "next/image";
import { Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { certificates, sectionCopy } from "@/content";
import { icons } from "@/lib/icons";

export function CertificatesSection() {
  return (
    <SectionShell
      id="certificates"
      heading={sectionCopy.certificates}
      headingClassName="mb-12 text-center"
    >
      <div className="space-y-12">
        {certificates.map((certificate, index) => (
          <div
            key={certificate.id}
            className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center"
          >
            <ScrollReveal delay={0.08} className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600">
                <Award className="h-4 w-4" />
                {certificate.badge}
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">
                  {certificate.title}
                </h3>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                  {certificate.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {certificate.tags.map((tag) => {
                  const TagIcon = icons[tag.icon];
                  return (
                    <Badge key={tag.label} variant="secondary" className="gap-1.5">
                      <TagIcon className="h-3.5 w-3.5" />
                      {tag.label}
                    </Badge>
                  );
                })}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-muted/40 p-3 shadow-sm">
                <Image
                  src={certificate.image.src}
                  alt={certificate.image.alt}
                  width={certificate.image.width}
                  height={certificate.image.height}
                  className="h-auto w-full rounded-xl object-cover shadow-md"
                  priority={index === 0}
                />
              </div>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
