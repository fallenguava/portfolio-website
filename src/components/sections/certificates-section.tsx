import Image from "next/image";
import { Award, BookOpen, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

export function CertificatesSection() {
  return (
    <section id="certificates" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:p-10">
          <ScrollReveal>
            <SectionHeading
              className="mb-12 text-center"
              eyebrow="Recognition"
              title="Certificates"
              description="A snapshot of the technical learning and milestones that continue to shape my growth."
            />
          </ScrollReveal>

          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <ScrollReveal delay={0.08} className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600">
                <Award className="h-4 w-4" />
                Verified achievement
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">
                  Go Programming Language Certificate
                </h3>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                  This certificate reflects my hands-on progress with Go, from
                  core language fundamentals to writing cleaner, more reliable
                  backend solutions.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  Backend fundamentals
                </Badge>
                <Badge variant="secondary" className="gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Practical learning
                </Badge>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-muted/40 p-3 shadow-sm">
                <Image
                  src="/images/certificates/golang-certificate.jpg"
                  alt="Go Programming Language certificate"
                  width={1200}
                  height={800}
                  className="h-auto w-full rounded-xl object-cover shadow-md"
                  priority
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
