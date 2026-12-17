import type { Project } from "@/types/portfolio";

export const temasTrainingHub: Project = {
  id: "temas-training-hub",
  title: "Temas Training Hub (TTHub)",
  shortDescription:
    "Maritime crew training and certification platform. Streamlined registration, prerequisite tracking, and auto-notifications. Built for 500+ personnel.",
  longDescription:
    "Temas Training Hub solved a critical business problem: manual training registration and certification for maritime vessel crew, with no way to track prerequisites or ensure compliance.\n\nChallenge:\n✗ Manual training signup process (Excel-based)\n✗ No prerequisite validation → unqualified crew attending courses\n✗ Lost notifications → missed registrations\n✗ No audit trail for compliance\n✗ Slow, error-prone admin workflows\n\nSolution:\n• Built comprehensive admin group registration system\n• Automated prerequisite document validation before enrollment\n• Real-time notification system for pending payments and deadlines\n• High-fidelity schedule visualization (interactive monthly calendars + card-based layouts)\n• Self-service portal for crew members to see requirements and status\n\nTechnical Implementation:\n• Backend: Go (Fiber) REST APIs with complex business logic\n• Frontend: Vue.js (Quasar) with sophisticated state management\n• Database: PostgreSQL for relational certification data\n• Features: Document upload validation, workflow state tracking, batch notifications\n\nImpact:\n✓ Now manages 500+ maritime personnel certification lifecycle\n✓ 100% prerequisite compliance (was 0% in manual system)\n✓ 80% reduction in admin workload through automation\n✓ Used daily by maritime training coordinators and vessel crews\n✓ Zero certification-related compliance incidents post-launch",
  caseStudy: {
    highlights: [
      {
        label: "Personnel Managed",
        value: "500+",
        emphasis: "high",
        icon: "Users",
      },
      {
        label: "Admin Workload",
        value: "↓ 80%",
        emphasis: "high",
        icon: "TrendingDown",
      },
      {
        label: "Prerequisite Compliance",
        value: "0% → 100%",
        emphasis: "high",
        icon: "ShieldCheck",
      },
      {
        label: "Compliance Incidents",
        value: "Zero post-launch",
        emphasis: "medium",
        icon: "BadgeCheck",
      },
    ],
    overview: [
      "Built a web-based training and certification platform for maritime vessel crew at PT Temas Tbk.",
      "Replaced a fully manual, Excel-based registration process with an automated end-to-end system.",
      "Now manages the full certification lifecycle for 500+ maritime personnel.",
    ],
    problem: [
      "Training registration was entirely manual — spreadsheets, no validation, no tracking.",
      "No prerequisite enforcement meant unqualified crew could attend courses, creating compliance risk.",
      "Missed payment notifications caused missed registrations and delayed certifications.",
      "No audit trail made regulatory compliance checks slow and unreliable.",
    ],
    solution: [
      "Built an admin group registration module to handle batch crew enrollment with validation.",
      "Automated prerequisite document checking before any enrollment is confirmed.",
      "Real-time notification system triggers on pending payments, approaching deadlines, and status changes.",
      "High-fidelity schedule visualization with interactive monthly calendar and card-format layout.",
      "Self-service portal so crew can independently track their own requirements and status.",
    ],
    architecture: {
      title: "System Architecture",
      layers: [
        {
          title: "Admin Layer",
          icon: "ShieldCheck",
          items: [
            "Group registration module (batch enrollment)",
            "Prerequisite document validation",
            "Schedule management (monthly calendar + card view)",
            "Pending payment tracking & batch notifications",
          ],
        },
        {
          title: "Crew Self-Service Layer",
          icon: "User",
          items: [
            "Personal training status dashboard",
            "Requirement checklist per certification",
            "Document upload portal",
            "Registration history",
          ],
        },
        {
          title: "Notification Layer",
          icon: "Bell",
          items: [
            "Automated payment reminders",
            "Deadline approach alerts",
            "Status change notifications",
            "Persistent state filtering across sessions",
          ],
        },
        {
          title: "Data Layer",
          icon: "Database",
          items: [
            "PostgreSQL relational schema for certification data",
            "Workflow state tracking per registration",
            "Audit log for compliance reporting",
            "Document storage with validation metadata",
          ],
        },
      ],
    },
    keyImplementations: [
      {
        title: "Prerequisite Validation Engine",
        icon: "ClipboardCheck",
        points: [
          "Validates required documents and prior certifications before enrollment is allowed.",
          "Supports configurable prerequisite rules per training course type.",
          "Persistent state filtering so admins can track incomplete prerequisites across sessions.",
        ],
        result: "Prerequisite compliance went from 0% to 100% post-launch.",
      },
      {
        title: "Group Registration Module",
        icon: "Users",
        points: [
          "Batch enrollment for admin-managed crew groups.",
          "Handles validation for each individual in the batch before confirming registration.",
          "Reduces per-registration admin time through a unified workflow.",
        ],
        result: "80% reduction in admin workload for training coordination.",
      },
      {
        title: "Schedule Visualization",
        icon: "CalendarDays",
        points: [
          "Interactive monthly calendar view for schedule overview.",
          "Card-format layout for per-training detail and quick actions.",
          "Real-time availability and slot management.",
        ],
        result:
          "Coordinators can manage complex schedules with zero spreadsheet dependency.",
      },
      {
        title: "Notification System",
        icon: "Bell",
        points: [
          "Automated alerts for pending payments, approaching deadlines, and status changes.",
          "Targeted to relevant crew and admin roles.",
          "Prevents missed registrations that previously caused delayed certifications.",
        ],
        result:
          "Zero missed registrations due to notification gaps post-launch.",
      },
    ],
    achievements: [
      "Managing certification lifecycle for 500+ maritime personnel.",
      "Prerequisite compliance: 0% (manual) → 100% (automated).",
      "Admin workload reduced by 80% through automation.",
      "Zero certification-related compliance incidents since launch.",
      "Used daily by maritime training coordinators and vessel crews.",
    ],
    demonstrates: [
      "Complex business logic implementation (prerequisite rules, batch workflows).",
      "State management for multi-step registration flows.",
      "Compliance-oriented system design with audit trail.",
      "User experience design for both admin-heavy and self-service use cases.",
      "End-to-end delivery in an enterprise Agile environment.",
    ],
  },
  category: "Web Dev",
  techStack: [
    "Go (Fiber)",
    "Vue.js (Quasar)",
    "PostgreSQL",
    "REST API",
    "State Management",
  ],
  image: "/images/projects/temas-training-hub.jpg",
  preview: {
    type: "cover",
    tagline: "Crew training and certification for 500+ maritime personnel",
    mockup: "browser",
  },
};
