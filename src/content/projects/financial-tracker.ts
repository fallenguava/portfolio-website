import type { Project } from "@/types/portfolio";

export const financialTracker: Project = {
  id: "financial-tracker",
  title: "Financial Tracker",
  shortDescription:
    "Responsive finance dashboard built with Next.js and shadcn/ui: transactions, accounts, categories, budgets and settings in a collapsible app shell.",
  longDescription:
    "Frontend for a financial tracking application.\n\nHighlights:\n• Next.js 16 App Router with TypeScript\n• shadcn/ui components on Tailwind CSS\n• App shell with a collapsible desktop sidebar, mobile drawer navigation and a top bar with user menu\n• Dashboard with a financial overview, plus pages for transactions, accounts, categories, budgets and settings\n• Navigation and site settings kept in configuration files so new pages are easy to add",
  category: "Web Dev",
  techStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  image: "/images/projects/financial-tracker.jpg",
  // Screenshot of the app running locally with its sample data.
};
