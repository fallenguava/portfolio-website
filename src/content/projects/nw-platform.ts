import type { Project } from "@/types/portfolio";

export const nwPlatform: Project = {
  id: "nw-platform",
  title: "NW Platform",
  shortDescription:
    "Multi-tenant platform for New World Machines country websites: one shared machine catalogue managed in a single admin panel, with per-country selection, contacts and sales routing.",
  longDescription:
    "NW Platform replaces separate, hand-maintained country websites with one system. The machine catalogue is managed once; each country website (starting with Thailand) shows its own selection of machines, contacts and sales routing.\n\nArchitecture:\n• pnpm + Turborepo monorepo: Payload CMS app (admin panel, REST API, auth), the Thailand website, and shared packages for domain rules, generated CMS types and configuration\n• PostgreSQL 17 with local media storage\n• Multi-tenant shared catalogue with field-level access for internal prices\n• Website pages for machines by category and product, industries, news, downloads, certificates and contact\n\nOperations:\n✓ Inquiries distributed to sales with round-robin routing\n✓ Bot protection with Cloudflare Turnstile; transactional email via Brevo\n✓ Hosted on a VPS with Coolify behind Cloudflare\n✓ Importer that migrates the legacy nwmachines.com content as drafts (idempotent)\n✓ Lint, typecheck, unit and integration tests as CI quality gates\n✓ Every major decision recorded as an Architecture Decision Record\n\nLive: the Thailand website (nwmachinesthailand.com) and its admin panel are in production.",
  category: "Web Dev",
  techStack: [
    "Next.js",
    "Payload CMS",
    "TypeScript",
    "PostgreSQL",
    "Turborepo",
    "Docker",
    "Coolify",
    "Cloudflare",
  ],
  image: "/images/projects/nw-platform.jpg",
  video: "/videos/projects/nw-platform.mp4",
  gallery: [
    {
      src: "/images/projects/nw-platform-admin.jpg",
      alt: "NW Platform admin panel: machine catalogue gallery",
    },
  ],
  featured: true,
  liveUrl: "https://nwmachinesthailand.com",
  preview: {
    type: "screenshot",
    url: "https://nwmachinesthailand.com/en",
    // "Switch the language here" hint.
    hide: ['[role="status"]'],
  },
};
