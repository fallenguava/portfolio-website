import type { Project } from "@/types/portfolio";

export const klausell: Project = {
  id: "klausell",
  title: "Klausell",
  shortDescription:
    "Personal mobile CRM for a B2B industrial machinery sales rep: track leads, manage follow-ups and get local reminders.",
  longDescription:
    "A mobile CRM built around how a field sales rep actually works.\n\nFeatures:\n• Customer list and detail pages with an auto-numbered customer ID and a status pipeline\n• Follow-up center grouped into Today, Upcoming and Overdue\n• Local reminders at 08:00 on each customer's next follow-up date\n• Swipe actions: swipe right to open WhatsApp, swipe left to delete (with confirmation)\n• Configurable dropdown options stored in the database\n\nEngineering:\n✓ Expo SDK 52 with Expo Router, NativeWind and Reanimated\n✓ Supabase (PostgreSQL) schema as an idempotent migration\n✓ Notification calls degrade gracefully when unavailable, so the app never crashes\n✓ Installable Android APK builds via EAS; type-checks with zero errors",
  category: "Mobile",
  techStack: [
    "React Native",
    "Expo",
    "TypeScript",
    "Supabase",
    "NativeWind",
    "Reanimated",
  ],
  image: "/images/projects/klausell.jpg",
  preview: {
    type: "cover",
    tagline: "Leads, follow-ups and reminders in a sales rep's pocket",
    mockup: "phone",
  },
};
