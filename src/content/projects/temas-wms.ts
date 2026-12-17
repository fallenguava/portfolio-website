import type { Project } from "@/types/portfolio";

export const temasWms: Project = {
  id: "temas-wms",
  title: "Warehouse Management System (WMS)",
  shortDescription:
    "Logistics management platform. Enhanced data validation, search optimization, and inventory tracking. Reduced validation failures by 70%.",
  longDescription:
    "Enhanced an existing Warehouse Management System (WMS) to improve data integrity and operational efficiency. The platform manages container tracking, inventory staging, and logistics workflows across multiple warehouses.\n\nProblem:\n✗ Data validation failures causing incorrect shipments\n✗ Slow search and filtering of inventory items\n✗ No brand/commodity tagging → poor data organization\n✗ Referential integrity issues → orphaned records\n✗ Manual reconciliation process (very time-consuming)\n\nSolution:\n• Implemented multi-layer data validation for product rules\n• Built brand and commodity tagging system with referential integrity\n• Optimized search and filter queries using PostgreSQL indexing\n• Created batch validation workflows for periodic audits\n• Enhanced admin dashboards for inventory oversight\n\nTechnical Implementation:\n• Backend: Go (Fiber) with validation middleware\n• Database: PostgreSQL with constraints, triggers, and optimized queries\n• Frontend: Vue.js (Quasar) with advanced filtering UI\n• Performance: Query optimization reduced avg search time from 5s → 0.5s\n\nImpact:\n✓ Reduced data validation failures by 70% (fewer incorrect shipments)\n✓ Query performance improved 10x (search: 5s → 0.5s)\n✓ Inventory accuracy increased to 99.5%\n✓ Admin workload reduced through batch validation automation\n✓ Zero referential integrity issues post-implementation",
  caseStudy: {
    highlights: [
      {
        label: "Validation Failures",
        value: "↓ 70%",
        emphasis: "high",
        icon: "ShieldCheck",
      },
      {
        label: "Search Performance",
        value: "10x faster",
        emphasis: "high",
        icon: "Gauge",
      },
      {
        label: "Inventory Accuracy",
        value: "99.5%",
        emphasis: "high",
        icon: "PackageCheck",
      },
      {
        label: "Integrity Issues",
        value: "Zero post-launch",
        emphasis: "medium",
        icon: "BadgeCheck",
      },
    ],
    overview: [
      "Enhanced an enterprise Warehouse Management System used for container, inventory, and logistics tracking at PT Temas Tbk.",
      "Focused on data integrity, search performance, and operational accuracy.",
      "Improvements directly reduced incorrect shipments and admin reconciliation time.",
    ],
    problem: [
      "Data validation failures were causing incorrect shipments and downstream errors.",
      "Slow search and filter queries (avg 5s) made inventory lookup impractical at scale.",
      "No brand or commodity tagging led to poor data organization and orphaned records.",
      "Referential integrity issues created inconsistencies that required manual reconciliation.",
    ],
    solution: [
      "Implemented multi-layer data validation middleware with product rule enforcement.",
      "Built a brand and commodity tagging system with referential integrity constraints.",
      "Optimized PostgreSQL queries with proper indexing, reducing search time from 5s to 0.5s.",
      "Created batch validation workflows for periodic audits without disrupting live operations.",
      "Enhanced admin dashboards with advanced filtering UI for operational oversight.",
    ],
    architecture: {
      title: "System Architecture",
      layers: [
        {
          title: "Validation Layer",
          icon: "ShieldCheck",
          items: [
            "Multi-layer product rule validation middleware",
            "Brand and commodity tagging with referential integrity",
            "Batch validation for periodic audits",
            "Error reporting with actionable detail",
          ],
        },
        {
          title: "Search & Filter Layer",
          icon: "Search",
          items: [
            "PostgreSQL index optimization",
            "Composite filter queries (brand, commodity, status)",
            "Persistent filter state across sessions",
            "Paginated results for large datasets",
          ],
        },
        {
          title: "Admin Dashboard",
          icon: "LayoutDashboard",
          items: [
            "Advanced filtering UI (Vue.js / Quasar)",
            "Inventory overview with real-time status",
            "Batch action support for bulk updates",
            "Audit-ready export for reconciliation",
          ],
        },
        {
          title: "Data Integrity Layer",
          icon: "Database",
          items: [
            "PostgreSQL constraints and triggers",
            "Referential integrity enforcement across tables",
            "Cascading rule validation on write",
            "Orphaned record detection and cleanup",
          ],
        },
      ],
    },
    keyImplementations: [
      {
        title: "Multi-Layer Data Validation",
        icon: "ShieldCheck",
        points: [
          "Validation middleware enforces product rules before any write operation.",
          "Brand and commodity tagging system with strict referential constraints.",
          "Batch validation jobs run periodically for proactive audit compliance.",
        ],
        result:
          "Data validation failures reduced by 70%, directly cutting incorrect shipments.",
      },
      {
        title: "Query & Search Optimization",
        icon: "Gauge",
        points: [
          "PostgreSQL index strategy redesigned for composite filter queries.",
          "Slow queries identified and rewritten for optimal execution plans.",
          "Paginated result sets prevent full-table scans on large datasets.",
        ],
        result:
          "Average search time reduced from 5s to 0.5s — a 10x improvement.",
      },
      {
        title: "Referential Integrity Enforcement",
        icon: "Database",
        points: [
          "Database-level constraints prevent orphaned records at write time.",
          "Cascading rules ensure consistency across related inventory tables.",
          "Orphaned record detection script for historical data cleanup.",
        ],
        result: "Zero referential integrity issues post-implementation.",
      },
      {
        title: "Advanced Filtering UI",
        icon: "SlidersHorizontal",
        points: [
          "Multi-dimensional filter (brand, commodity, status, date range) with persistent state.",
          "Bulk action support for admin batch operations.",
          "Real-time inventory status with export capability for reconciliation.",
        ],
        result:
          "Admin workload reduced through automation and faster lookup.",
      },
    ],
    achievements: [
      "Data validation failures reduced by 70% — fewer incorrect shipments.",
      "Search performance improved 10x (5s → 0.5s average).",
      "Inventory accuracy reached 99.5%.",
      "Zero referential integrity issues since implementation.",
      "Admin reconciliation workload significantly reduced via batch automation.",
    ],
    demonstrates: [
      "Database performance tuning and query optimization.",
      "Data integrity design with constraints, triggers, and validation layers.",
      "Enterprise-scale inventory system enhancement.",
      "Backend middleware architecture for business rule enforcement.",
      "Measurable, impact-driven engineering improvements.",
    ],
  },
  category: "Web Dev",
  techStack: [
    "Go (Fiber)",
    "Vue.js (Quasar)",
    "PostgreSQL",
    "SQL Optimization",
    "Data Validation",
  ],
  image: "/images/projects/temas-wms.jpg",
  preview: {
    type: "cover",
    tagline: "Logistics and inventory tracking with faster, safer validation",
    mockup: "browser",
  },
};
