import type { Project } from "@/types/portfolio";

export const damuMachinery: Project = {
  id: "damu-machinery",
  title: "Damu Machinery",
  shortDescription:
    "Trilingual company website (English, Chinese, Indonesian) for a Wuxi-based manufacturer of filling, capping, mixing and packaging machines.",
  longDescription:
    "Company website for Wuxi Damu Machinery Equipment Co., Ltd., built to bring in export inquiries from buyers in different markets.\n\nHighlights:\n• Next.js 16 (App Router) with every language fully pre-rendered as static pages\n• Visitors are routed to English, Chinese or Indonesian based on their saved choice, then their browser language\n• All copy lives in typed dictionaries: a missing translation is a TypeScript error, not a broken page\n• Tailwind CSS v4 design tokens; favicon, Apple icon and Open Graph image generated in code\n• Product photos can be added without code changes: drop a file named after the product id and it appears\n\nResult: a fast, SEO-friendly site that the business can update without a developer for day-to-day changes.",
  category: "Web Dev",
  techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "i18n", "Vercel"],
  image: "/images/projects/damu-machinery.jpg",
  video: "/videos/projects/damu-machinery.mp4",
  liveUrl: "https://wuxidamumachinery.com",
  preview: {
    type: "screenshot",
    url: "https://wuxidamumachinery.com/en",
    // The "change language here" hint covers the header for 60 s.
    hide: ['[role="note"]'],
  },
};
