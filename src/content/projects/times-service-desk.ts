import type { Project } from "@/types/portfolio";

export const timesServiceDesk: Project = {
  id: "times-service-desk",
  title: "TIMES Service Desk",
  shortDescription:
    "Enterprise IT ticketing platform with approval workflows (LOA) and audit trails. Handles 100+ tickets/day across 3 IT divisions.",
  longDescription:
    'TIMES Service Desk addressed a critical enterprise problem: 3 IT divisions (Support, Infrastructure, Product) had no standardized ticketing system. Result: manual workflows, compliance gaps, slow response times, and zero audit trail for sensitive changes.\n\nChallenge:\n✗ No standardized issue tracking across divisions\n✗ Manual approval workflows → bottlenecks and compliance risk\n✗ No audit trail for regulatory compliance\n✗ Lost context → repeated issues and slow resolution\n✗ Staff confusion over ticket routing and ownership\n\nSolution: Built enterprise ticketing platform with dynamic workflows:\n\n1. Workflow Engine:\n   • Ticket lifecycle: new → take → in-progress → postpone → re-open → resolve\n   • LOA (Letter of Approval) chain for sensitive changes\n   • Role-based status transitions (admin/operator/viewer roles)\n   • Auto-routing based on category and skill tags\n\n2. Audit & Compliance:\n   • Complete history of who-did-what-when for every ticket\n   • All approvals logged with timestamp and actor\n   • 90-day retention for incident investigation\n   • Supports post-mortems and compliance audits\n\n3. Portal Features:\n   • Self-service ticketing ("My Requests" dashboard)\n   • Staff can track their own tickets end-to-end\n   • Real-time notifications (assignment, approval, resolution)\n   • Company-specific categories (auto-assigns to correct team)\n\nTechnical Architecture:\n• Backend: Go (Fiber) with clean architecture patterns\n• Frontend: Vue.js (Quasar) responsive & accessible UI\n• Database: PostgreSQL (complex relational models for approval workflows, audit trail)\n• Integration: Jenkins-based deployment pipeline\n\nPost-Launch Impact:\n✓ 100+ tickets/day processed (was 0)\n✓ 99% LOA compliance for approval workflows (was 0%)\n✓ Average resolution time: 2 hours (was 24+ hours before)\n✓ Used daily by 50+ staff across IT Support, Infrastructure, Product teams\n✓ Zero compliance violations for unapproved changes (major security win)',
  caseStudy: {
    highlights: [
      {
        label: "Tickets/Day",
        value: "100+",
        emphasis: "high",
        icon: "Ticket",
      },
      {
        label: "Resolution Time",
        value: "24h → 2h",
        emphasis: "high",
        icon: "Timer",
      },
      {
        label: "LOA Compliance",
        value: "0% → 99%",
        emphasis: "high",
        icon: "BadgeCheck",
      },
      {
        label: "Active Users",
        value: "50+ staff",
        emphasis: "medium",
        icon: "Users",
      },
    ],
    overview: [
      "Built an enterprise IT ticketing system used across 3 divisions: IT Support, IT Infrastructure, and IT Product at PT Temas Tbk.",
      "Replaced fully manual issue handling with a structured workflow engine including LOA approval chains.",
      "Delivered end-to-end solo — from requirements grooming to production deployment.",
    ],
    problem: [
      "Three IT divisions had no shared ticketing system — requests were tracked via chat, email, and spreadsheets.",
      "No approval chain for sensitive changes meant compliance and security risks.",
      "Zero audit trail made incident investigations and post-mortems impossible.",
      "Staff had no visibility into their own ticket status, causing repeated follow-ups and lost context.",
    ],
    solution: [
      "Designed a dynamic workflow engine with full ticket lifecycle: new → take → in-progress → postpone → re-open → resolve.",
      "Built LOA (Letter of Approval) approval chain for sensitive changes with role-based authorization.",
      "Created a self-service 'My Requests' portal for staff to submit and track their own tickets.",
      "Auto-routing by category ensures tickets land on the correct team without manual triage.",
      "90-day audit log retention supports post-mortems, compliance audits, and incident investigations.",
    ],
    architecture: {
      title: "System Architecture",
      layers: [
        {
          title: "Workflow Engine",
          icon: "GitPullRequest",
          items: [
            "Ticket lifecycle state machine",
            "LOA approval chain for sensitive changes",
            "Role-based status transitions (admin / operator / viewer)",
            "Auto-routing by category and skill tags",
          ],
        },
        {
          title: "Self-Service Portal",
          icon: "LayoutDashboard",
          items: [
            "'My Requests' dashboard",
            "Ticket submission with company-specific categories",
            "Real-time status tracking",
            "Notification on assignment, approval, and resolution",
          ],
        },
        {
          title: "Audit & Compliance Layer",
          icon: "ClipboardList",
          items: [
            "Full history: who-did-what-when per ticket",
            "All approvals logged with timestamp and actor",
            "90-day retention for incident investigation",
            "Compliance-ready export for audits",
          ],
        },
        {
          title: "Data & Deployment Layer",
          icon: "Database",
          items: [
            "PostgreSQL with complex relational approval models",
            "Go (Fiber) clean architecture backend",
            "Vue.js (Quasar) responsive frontend",
            "Jenkins CI/CD pipeline",
          ],
        },
      ],
    },
    keyImplementations: [
      {
        title: "Dynamic Workflow Engine",
        icon: "GitPullRequest",
        points: [
          "State machine manages full ticket lifecycle with valid transition rules.",
          "LOA chain enforces multi-step approval for sensitive IT changes.",
          "Role-based transition permissions prevent unauthorized status changes.",
        ],
        result: "LOA compliance jumped from 0% to 99% post-launch.",
      },
      {
        title: "Audit Trail & Compliance",
        icon: "ClipboardList",
        points: [
          "Every action logged with actor, timestamp, and previous state.",
          "90-day retention policy for full incident investigation coverage.",
          "Supports post-mortems, regulatory audits, and SLA reporting.",
        ],
        result: "Zero unapproved changes post-launch — a major security win.",
      },
      {
        title: "Self-Service Staff Portal",
        icon: "LayoutDashboard",
        points: [
          "'My Requests' dashboard gives every staff member full ticket visibility.",
          "Company-specific category taxonomy auto-routes to the correct team.",
          "Real-time notifications on every status transition.",
        ],
        result:
          "Eliminated repeated follow-up messages and lost ticket context.",
      },
      {
        title: "End-to-End Solo Delivery",
        icon: "Workflow",
        points: [
          "Led requirements grooming, sprint planning, and daily standups.",
          "Designed, built, and tested the entire system independently.",
          "Deployed across SIT → UAT → PROD via Jenkins CI/CD pipeline.",
        ],
        result:
          "Production-ready enterprise system delivered by a single developer.",
      },
    ],
    achievements: [
      "Processing 100+ tickets/day across 3 IT divisions (was 0 before).",
      "Average resolution time reduced from 24+ hours to 2 hours.",
      "LOA approval compliance: 0% → 99%.",
      "Used daily by 50+ staff across IT Support, Infrastructure, and Product.",
      "Zero compliance violations for unapproved sensitive changes since launch.",
    ],
    demonstrates: [
      "Enterprise workflow engine design with state machine architecture.",
      "Compliance-oriented development with full audit trail.",
      "End-to-end solo product delivery in an Agile environment.",
      "Complex relational data modeling for approval workflows.",
      "Cross-division stakeholder communication and requirements gathering.",
    ],
  },
  category: "Web Dev",
  techStack: [
    "Go (Fiber)",
    "Vue.js (Quasar)",
    "PostgreSQL",
    "Workflow Engine",
    "Audit Trail",
  ],
  image: "/images/projects/times-service-desk.jpg",
  preview: {
    type: "cover",
    tagline: "Enterprise IT ticketing with approval workflows and audit trails",
    mockup: "browser",
  },
};
