import type { Project } from "@/types/portfolio";

export const waRotator: Project = {
  id: "wa-rotator",
  title: "WA Rotator",
  shortDescription:
    "Round-robin WhatsApp link that spreads every lead across the active sales team, with bot and prefetch detection, ad attribution and a fail-safe fallback.",
  longDescription:
    "One WhatsApp link for ads and the website; every visitor is sent to the next active sales person, and every visit is logged.\n\nHow a request is handled:\n• Real people (including Instagram, Facebook and TikTok in-app browsers) advance the rotation\n• Repeat taps within a short window go to the same sales person, so a lead is never split\n• Browser prefetches reserve the turn; crawlers and link checkers get the same destination without using a turn (no cloaking)\n• If the database is down or slow, visitors go to a fallback number, so no lead is lost\n\nTracking:\n✓ Logs source, kind of visit, country and an anonymous visitor hash (the raw IP is never stored)\n✓ Captures Google Ads and Meta click IDs and UTM tags for attribution\n✓ Backwards-compatible database migrations and a dependency-free test suite covering real user agents, bots, timeouts and failures",
  category: "Web Dev",
  techStack: [
    "Node.js",
    "Vercel Functions",
    "Supabase",
    "PostgreSQL",
    "PL/pgSQL",
  ],
  image: "/images/projects/wa-rotator.jpg",
  preview: {
    type: "cover",
    tagline: "One WhatsApp link, leads shared fairly across a sales team",
    mockup: "terminal",
  },
};
