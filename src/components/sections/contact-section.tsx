import { ContactForm } from "@/components/contact/contact-form";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { sectionCopy, socialLinks } from "@/content";
import { icons } from "@/lib/icons";

export function ContactSection() {
  const copy = sectionCopy.contact;

  return (
    <SectionShell id="contact" heading={copy}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal direction="left">
          <div className="space-y-8">
            <div>
              <h3 className="mb-4 text-2xl font-bold text-foreground">
                {copy.pitchTitle}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {copy.pitch}
              </p>
            </div>

            <div className="space-y-3">
              {socialLinks.map((link) => {
                const Icon = icons[link.icon];
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-lg border border-border/50 bg-card p-4 transition-all duration-200 hover:border-blue-500/50 hover:shadow-md hover:shadow-blue-500/5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {link.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {link.label}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="rounded-2xl border border-border/50 bg-card p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 text-lg font-semibold text-foreground">
              {copy.formTitle}
            </h3>
            <ContactForm />
          </div>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}
