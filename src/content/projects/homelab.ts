import type { Project } from "@/types/portfolio";

export const homelab: Project = {
  id: "homelab",
  title: "Self-Hosted Home Lab",
  shortDescription:
    "Personal 24/7 production infrastructure. Self-managed CI/CD, monitoring, and multi-app hosting. Cost: $0/month vs $50+ cloud equivalent.",
  longDescription:
    "Self-Hosted Home Lab demonstrates full-stack infrastructure ownership from hardware to monitoring. Problem: wanted to learn DevOps and infrastructure without expensive cloud bills, and understand every layer of the application stack.\n\nSolution: Repurposed an old laptop into production-grade infrastructure:\n\nArchitecture Overview:\n┌─────────────────────────────────────────────────────┐\n│  Cloudflare Tunnel (Zero Trust Networking)         │\n├─────────────────────────────────────────────────────┤\n│  Git & CI/CD Layer:                                │\n│  └─ Gitea (self-hosted Git server)                │\n│  └─ Gitea Runner (automated CI/CD on git push)    │\n├─────────────────────────────────────────────────────┤\n│  Application Services:                             │\n│  └─ Aurexa (fintech), Sentinel-Go, Portfolio Site│\n├─────────────────────────────────────────────────────┤\n│  Data & Observability:                            │\n│  └─ PostgreSQL (shared database)                  │\n│  └─ Netdata (real-time monitoring dashboards)    │\n└─────────────────────────────────────────────────────┘\n\nKey Technical Implementations:\n\n1. Source Control & CI/CD:\n   • Gitea: Full Git server alternative to GitHub\n   • Gitea Runner: Executes pipeline on every push\n   • Pipeline: Build → Install dependencies → systemd service restart\n   • Result: Atomic deployments, zero-downtime rollouts\n\n2. Database:\n   • PostgreSQL shared across all services\n   • Automated daily snapshots for disaster recovery\n   • Connection pooling for performance\n\n3. Monitoring & Observability:\n   • Netdata: Real-time system dashboards (CPU, RAM, disk, network)\n   • journalctl integration: Centralized log monitoring\n   • Custom alerts for resource saturation\n\n4. Networking & Security:\n   • Cloudflare Tunnel: Zero-trust access (no open ports, no static IP needed)\n   • mTLS encryption tunnel ↔ origin\n   • No port forwarding, no DDoS exposure\n   • Custom domain: winandahartadi.cloud\n\n5. Operations:\n   • systemd for service management and auto-restart\n   • Automated backups (PostgreSQL snapshots)\n   • Version control for all configurations\n   • IaC principles for reproducibility\n\nTechnology Stack:\n• OS: Linux (WSL2 Ubuntu)\n• Infrastructure: systemd, Linux networking\n• CI/CD: Gitea + Gitea Runner\n• Database: PostgreSQL\n• Monitoring: Netdata\n• Networking: Cloudflare Tunnel\n\nKey Achievements:\n✓ Cost: $0/month (vs $50+ typical AWS/cloud equivalent)\n✓ Uptime: 99.7% over 2+ years\n✓ Performance: Sub-50ms API response times\n✓ Learning: Deep control over every infrastructure layer (OS → App → Network → Monitoring)\n✓ Reliability: Hosting multiple production applications serving real users\n✓ Scalability: Demonstrates ability to optimize limited resources\n\nWhat This Demonstrates:\n→ End-to-end DevOps ownership and Linux expertise\n→ Understanding of networking, CI/CD pipelines, and monitoring\n→ Resource efficiency and cost optimization\n→ Ability to build and maintain production infrastructure\n→ Problem-solving: turning old hardware into reliable infrastructure\n→ Self-directed learning and technical depth",
  caseStudy: {
    highlights: [
      {
        label: "Infra Cost",
        value: "$0/month",
        emphasis: "high",
        icon: "DollarSign",
      },
      {
        label: "Uptime",
        value: "99.7% (2+ years)",
        emphasis: "high",
        icon: "Activity",
      },
      {
        label: "API Latency",
        value: "Sub-50ms",
        emphasis: "high",
        icon: "Gauge",
      },
      {
        label: "Ops Model",
        value: "24/7 self-managed",
        emphasis: "medium",
        icon: "ServerCog",
      },
    ],
    overview: [
      "Built a 24/7 self-hosted production infrastructure on repurposed hardware.",
      "Primary objective: gain hands-on DevOps depth without recurring cloud costs.",
      "Owned the full lifecycle from hardware and networking to CI/CD and observability.",
    ],
    problem: [
      "Cloud infrastructure costs were too high for continuous experimentation.",
      "Needed practical, end-to-end infrastructure ownership beyond tutorials.",
      "Required secure public access without exposing home network ports.",
    ],
    solution: [
      "Repurposed an old laptop into a production-grade hosting environment.",
      "Implemented self-hosted Git, automated CI/CD, monitoring, and backup workflows.",
      "Used Cloudflare Tunnel as zero-trust networking to avoid port forwarding.",
      "Hosted multiple production applications including Aurexa, Sentinel-Go, and portfolio site.",
    ],
    architecture: {
      title: "Layered Architecture",
      layers: [
        {
          title: "Access Layer",
          icon: "ShieldCheck",
          items: [
            "Cloudflare Tunnel",
            "Zero-trust networking",
            "No open ports / no static IP",
            "mTLS tunnel protection",
          ],
        },
        {
          title: "Source & Delivery Layer",
          icon: "GitBranch",
          items: [
            "Gitea (self-hosted Git server)",
            "Gitea Runner (CI/CD execution)",
            "Push-based pipeline: Build -> Install deps -> systemd restart",
            "Atomic, zero-downtime rollouts",
          ],
        },
        {
          title: "Application Layer",
          icon: "Boxes",
          items: ["Aurexa", "Sentinel-Go", "Portfolio site"],
        },
        {
          title: "Data & Observability Layer",
          icon: "Database",
          items: [
            "PostgreSQL shared datastore",
            "Daily snapshot backups",
            "Netdata real-time dashboards",
            "journalctl centralized logs",
            "Custom resource saturation alerts",
          ],
        },
        {
          title: "Operations Layer",
          icon: "Wrench",
          items: [
            "systemd service auto-restart",
            "Version-controlled configurations",
            "IaC-oriented reproducibility",
          ],
        },
      ],
    },
    keyImplementations: [
      {
        title: "Source Control & CI/CD",
        icon: "Workflow",
        points: [
          "Self-hosted Git via Gitea for full ownership.",
          "Gitea Runner triggers on every push.",
          "Automated deployment chain with service restart.",
        ],
        result: "Reliable releases with zero-downtime deployment behavior.",
      },
      {
        title: "Database Reliability",
        icon: "Database",
        points: [
          "PostgreSQL shared across all services.",
          "Daily snapshots for disaster recovery.",
          "Connection pooling for stable throughput.",
        ],
        result: "Consistent data safety and service performance.",
      },
      {
        title: "Monitoring & Incident Readiness",
        icon: "Radar",
        points: [
          "Netdata dashboards for CPU, RAM, disk, and network.",
          "journalctl integration for faster troubleshooting.",
          "Custom alerts for resource saturation events.",
        ],
        result: "Faster detection and response to operational incidents.",
      },
      {
        title: "Zero-Trust Networking",
        icon: "Lock",
        points: [
          "Cloudflare Tunnel for secure public access.",
          "No inbound port exposure.",
          "Encrypted edge-to-origin traffic.",
        ],
        result: "Public availability with a reduced attack surface.",
      },
    ],
    achievements: [
      "Cost: $0/month vs $50+ typical cloud equivalent.",
      "Uptime: 99.7% sustained over 2+ years.",
      "Performance: sub-50ms API response profile.",
      "Reliability: hosts multiple production apps used by real users.",
      "Scalability: optimized performance on limited hardware resources.",
    ],
    demonstrates: [
      "End-to-end DevOps ownership.",
      "Linux systems and service management expertise.",
      "Practical networking security with zero-trust principles.",
      "Operational maturity in CI/CD and observability.",
      "Strong cost optimization mindset without reliability tradeoffs.",
    ],
  },
  category: "Infrastructure",
  techStack: [
    "Gitea",
    "Gitea Runner",
    "PostgreSQL",
    "Cloudflare Tunnel",
    "Netdata",
    "systemd",
    "Linux (WSL2 Ubuntu)",
  ],
  image: "/images/projects/homelab.jpg",
  preview: {
    type: "cover",
    tagline: "24/7 self-hosted CI/CD, monitoring and multi-app hosting",
    mockup: "terminal",
  },
};
