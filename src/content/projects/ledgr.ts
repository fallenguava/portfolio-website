import type { Project } from "@/types/portfolio";

export const ledgr: Project = {
  id: "ledgr",
  title: "Ledgr",
  shortDescription:
    "Personal financial platform built with Vue 3 and Quasar on Supabase: accounts, transactions, charts and PDF export, with admin-approved sign-ups.",
  longDescription:
    "Ledgr is a personal financial platform for keeping track of accounts and transactions in one place.\n\nHighlights:\n• Vue 3 + Quasar frontend with Pinia state management and Vue Router\n• Supabase for authentication and data\n• Sign-up flow with an approval step before new users get access\n• Account and transaction management with Chart.js visualisations\n• PDF export of financial data",
  category: "Web Dev",
  techStack: [
    "Vue.js",
    "Quasar",
    "TypeScript",
    "Pinia",
    "Supabase",
    "Chart.js",
  ],
  image: "/images/projects/ledgr.jpg",
  liveUrl: "https://ledgr-seven.vercel.app",
  preview: {
    type: "cover",
    tagline: "Accounts, transactions and reports in one workspace",
    mockup: "browser",
  },
};
