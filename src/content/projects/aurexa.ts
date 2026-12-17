import type { Project } from "@/types/portfolio";

export const aurexa: Project = {
  id: "aurexa",
  title: "Aurexa",
  shortDescription:
    "Full-stack personal finance platform with event sourcing architecture for audit-trail transactions. Available on web (Vue.js) and mobile (Flutter).",
  longDescription:
    "Aurexa solves the problem of fragmented personal finance tracking across multiple payments.\n\nSolution: Designed and built a dual-platform personal finance app with event sourcing architecture:\n• Backend: Fastify/TypeScript API with event-driven balance calculations (guaranteed accuracy)\n• Frontend: Vue.js responsive web app + Flutter cross-platform mobile\n• Database: PostgreSQL (Supabase) with automated backups\n• Performance: BullMQ background workers for async reconciliation and notifications\n• Infrastructure: Self-managed Hetzner server with automated deployment\n\nTechnical Highlights:\n✓ Event sourcing handles thousands of transactions without calculation drift\n✓ Sub-100ms API response times through optimization and caching\n✓ Monthly balance snapshots for performance scaling\n✓ Full audit trail for every transaction (compliance-ready)\n\nImpact: Market-ready for Indonesia's growing fintech ecosystem with payment methods most Indonesians actually use.",
  caseStudy: {
    highlights: [
      {
        label: "Platforms",
        value: "Web + Mobile",
        emphasis: "high",
        icon: "MonitorSmartphone",
      },
      {
        label: "API Latency",
        value: "Sub-100ms",
        emphasis: "high",
        icon: "Gauge",
      },
      {
        label: "Focus",
        value: "Financial Accuracy",
        emphasis: "high",
        icon: "ShieldCheck",
      },
      {
        label: "Architecture",
        value: "Event Sourcing",
        emphasis: "medium",
        icon: "GitGraph",
      },
    ],
    overview: [
      "Built a dual-platform personal finance app targeting Indonesia's fragmented digital payment ecosystem.",
      "Designed around event sourcing to guarantee balance accuracy and full audit trail.",
    ],
    problem: [
      "Personal finance tracking across multiple Indonesian payment methods is fragmented and error-prone.",
      "Traditional balance recalculation at scale leads to drift and performance bottlenecks.",
      "No existing solution that fits the Indonesian payment landscape with a proper audit trail.",
    ],
    solution: [
      "Designed event sourcing architecture where every transaction is an immutable event — balance is always derived, never mutated.",
      "Monthly balance snapshots act as checkpoints to keep read performance fast as transaction history grows.",
    ],
    architecture: {
      title: "System Architecture",
      layers: [
        {
          title: "Client Layer",
          icon: "MonitorSmartphone",
          items: [
            "Vue.js web app (responsive)",
            "Flutter mobile app (iOS & Android)",
            "Shared API contract via TypeScript types",
          ],
        },
        {
          title: "API Layer",
          icon: "Server",
          items: [
            "Fastify / TypeScript REST API",
            "Event sourcing engine for balance calculation",
            "Monthly snapshot scheduler",
          ],
        },
        {
          title: "Background Workers",
          icon: "Cpu",
          items: [
            "BullMQ job queues",
            "Async transaction reconciliation",
            "Push notification dispatch",
            "Scheduled snapshot generation",
          ],
        },
        {
          title: "Data Layer",
          icon: "Database",
          items: [
            "PostgreSQL via Supabase",
            "Immutable transaction event log",
            "Balance snapshot table",
            "Automated backups",
          ],
        },
      ],
    },
    keyImplementations: [
      {
        title: "Event Sourcing Architecture",
        icon: "GitGraph",
        points: [
          "Every transaction is stored as an immutable event, never mutated.",
          "Balance is always derived from the event log — no calculation drift.",
          "Monthly snapshots act as checkpoints to keep reads fast at scale.",
        ],
        result:
          "Guaranteed balance accuracy with a full, compliance-ready audit trail.",
      },

      {
        title: "Background Job Processing",
        icon: "Cpu",
        points: [
          "BullMQ handles async reconciliation without blocking the API.",
          "Scheduled workers generate monthly balance snapshots automatically.",
          "Push notifications dispatched via job queue for reliability.",
        ],
        result:
          "Responsive API with heavy work offloaded to background workers.",
      },
      {
        title: "Dual-Platform Frontend",
        icon: "MonitorSmartphone",
        points: [
          "Vue.js web app for desktop and mobile browser access.",
          "Flutter mobile app for native iOS and Android experience.",
          "Shared backend API contract ensures consistent data across platforms.",
        ],
        result:
          "Single backend serving two fully-featured client applications.",
      },
    ],
    achievements: [
      "Dual-platform: fully functional on both web (Vue.js) and mobile (Flutter).",
      "Sub-100ms API response times with event sourcing and snapshot optimization.",
      "Full audit trail for every transaction — compliance-ready by design.",
      "Self-hosted on Homelab with automated CI/CD — $0 extra infrastructure cost.",
    ],
    demonstrates: [
      "Full-stack product ownership from architecture to deployment.",
      "Financial systems design with event sourcing and data integrity.",
      "Cross-platform development with a shared API backend.",
      "Performance-oriented design with background workers and caching.",
    ],
  },
  category: "Web Dev",
  techStack: [
    "Vue.js",
    "Flutter",
    "Fastify",
    "TypeScript",
    "PostgreSQL",
    "Supabase",
  ],
  image: "/images/projects/aurexa.jpg",
  liveUrl: "https://aurexa.winandahartadi.cloud",
  preview: { type: "screenshot" },
  featured: true,
};
