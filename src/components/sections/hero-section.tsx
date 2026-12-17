import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { personalInfo, projects, socialLinks } from "@/content";
import { icons } from "@/lib/icons";

const facts = [
  { value: `${projects.length}+`, label: "projects built" },
  {
    value: `${projects.filter((p) => p.liveUrl).length}`,
    label: "products live",
  },
  { value: personalInfo.experienceLabel, label: "professional experience" },
];

const heroSocials = socialLinks.filter((link) =>
  ["GitHub", "LinkedIn", "Email"].includes(link.name),
);

const nameLines = personalInfo.name.split(" ");

// Keep the last word of the headline on one line ("end-to-end" must not split at a hyphen).
const headlineWords = personalInfo.headline.split(" ");
const headlineLast = headlineWords.pop();

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate scroll-mt-20 overflow-hidden"
    >
      {/* A single soft light behind the portrait. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-160 w-160 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_14%,transparent),transparent)] lg:right-0"
      />

      <Container className="flex flex-col pb-10 pt-10 sm:pt-16 lg:min-h-[calc(100svh-4.5rem)] lg:pb-10 lg:pt-14">
        <div className="grid items-center gap-8 sm:gap-10 lg:flex-1 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <ScrollReveal immediate delay={0.05}>
              <p className="mb-5 text-sm font-medium text-muted-foreground sm:text-base">
                {personalInfo.role}
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.12}>
              <h1 className="font-display text-[clamp(3.25rem,min(8.4vw,15svh),7.25rem)] font-light leading-[0.92] tracking-[-0.045em] text-foreground">
                {nameLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.2}>
              <p className="mt-7 max-w-[30ch] font-display text-xl font-normal leading-snug tracking-tight text-foreground/85 sm:text-2xl">
                {headlineWords.join(" ")}{" "}
                <span className="whitespace-nowrap">{headlineLast}</span>
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.26}>
              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted-foreground">
                {personalInfo.bio}
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.32}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={personalInfo.cvUrl}
                  download
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden />
                  Download CV
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center rounded-full border border-foreground/15 px-6 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Get in touch
                </a>

                <span
                  aria-hidden
                  className="mx-2 hidden h-6 w-px bg-border sm:block"
                />

                <div className="flex items-center gap-1">
                  {heroSocials.map((link) => {
                    const Icon = icons[link.icon];
                    return (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        title={link.label}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal
            immediate
            delay={0.1}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <figure className="w-28 rounded-[1.6rem] border border-foreground/10 bg-card/60 p-1.5 shadow-[0_30px_80px_-40px_color-mix(in_oklch,var(--foreground)_45%,transparent)] backdrop-blur-sm sm:w-40 sm:p-2 lg:ml-auto lg:w-full lg:max-w-sm lg:rounded-[2rem] lg:p-2.5">
              <div className="relative aspect-4/5 overflow-hidden rounded-[1.2rem] bg-muted lg:rounded-[1.55rem]">
                <Image
                  src={personalInfo.portrait}
                  alt={personalInfo.name}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 160px, 384px"
                />
              </div>
            </figure>
          </ScrollReveal>
        </div>

        <ScrollReveal immediate delay={0.4}>
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-border/80 pt-6 text-sm lg:mt-16">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-2">
                <dt className="order-2 text-muted-foreground">{fact.label}</dt>
                <dd className="order-1 font-display text-base font-semibold tabular-nums text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </Container>
    </section>
  );
}
