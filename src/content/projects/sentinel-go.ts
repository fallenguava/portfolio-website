import type { Project } from "@/types/portfolio";

export const sentinelGo: Project = {
  id: "sentinel-go",
  title: "Sentinel-Go",
  shortDescription:
    "Self-hosted security and infrastructure monitoring agent in Go. Unified CCTV surveillance + server ops via Telegram. Zero port exposure via Cloudflare Tunnel.",
  longDescription:
    "Sentinel-Go solves the problem of expensive, closed-source commercial monitoring solutions that require port forwarding and recurring subscription fees. Needed a unified way to monitor home security (CCTV) and server operations (metrics, service control) remotely and securely.\n\nSolution: Built a single Go application that consolidates two critical functions:\n\n1. CCTV Surveillance:\n   • Connects directly to Hikvision DVR via ISAPI (Digest Authentication)\n   • Captures snapshots from 7 cameras simultaneously\n   • Composites into single image collage\n   • Sends to Telegram on configurable schedule\n   • Zero public exposure: Cloudflare Tunnel tunnels all traffic\n\n2. Server Agent (Infrastructure Monitoring):\n   • Real-time system metrics: CPU, RAM, disk via /proc\n   • Service management: start/stop/restart any systemd service via Telegram\n   • Log retrieval: tail journalctl logs from any service\n   • All operations via secure Telegram bot interface\n\nSecurity Architecture:\n✓ Role-based access control (admin/user roles)\n✓ 6-digit PIN authentication with bcrypt hashing\n✓ 3-day session tokens with automatic expiration\n✓ Brute-force lockout after 3 failed PIN attempts\n✓ Complete audit trail in PostgreSQL\n✓ Telegram bot API for secure, authenticated communication\n✓ Cloudflare Tunnel for zero-trust networking (no open ports)\n\nTechnical Implementation:\n• Language: Go (memory-efficient, single binary deployment)\n• Storage: PostgreSQL for audit logs and session management\n• Networking: Cloudflare Tunnel (mTLS protected)\n• Deployment: WSL2 Ubuntu running 24/7\n\nImpact:\n✓ Replaces 3 commercial tools (savings: $40+/month)\n✓ Sub-second response times for critical alerts\n✓ Secure remote access without compromising home network\n✓ 6+ months uptime on production server\n✓ Open source for community learning and contribution",
  caseStudy: {
    highlights: [
      {
        label: "Tools Replaced",
        value: "3 commercial apps",
        emphasis: "high",
        icon: "PackageCheck",
      },
      {
        label: "Monthly Savings",
        value: "$40+/month",
        emphasis: "high",
        icon: "DollarSign",
      },
      {
        label: "Alert Latency",
        value: "Sub-second",
        emphasis: "high",
        icon: "Gauge",
      },
      {
        label: "Uptime",
        value: "6+ months",
        emphasis: "medium",
        icon: "Activity",
      },
    ],
    overview: [
      "Built a unified home security and server monitoring agent in Go, operated entirely via Telegram bot.",
      "Consolidates CCTV surveillance and server operations into a single, self-hosted binary.",
      "Zero port exposure achieved via Cloudflare Tunnel — no home network risk.",
    ],
    problem: [
      "Commercial CCTV monitoring and server management tools are expensive and closed-source.",
      "Most solutions require port forwarding, which exposes the home network to attack.",
      "No single tool unified CCTV monitoring and server control in one interface.",
      "Needed secure remote access to server services without a VPN or exposed ports.",
    ],
    solution: [
      "Built a single Go binary that handles both CCTV snapshot delivery and server agent operations.",
      "Used Hikvision ISAPI to pull snapshots directly from the DVR without a cloud middleman.",
      "Telegram bot as the sole interface — no web UI to expose, no extra attack surface.",
      "Role-based access with PIN auth and session management for multi-user safety.",
      "Cloudflare Tunnel as zero-trust networking layer — no open ports, mTLS protection end-to-end.",
    ],
    architecture: {
      title: "System Architecture",
      layers: [
        {
          title: "Interface Layer",
          icon: "MessageCircle",
          items: [
            "Telegram Bot API (sole user interface)",
            "Role-based command routing (admin / user)",
            "PIN authentication with session tokens",
            "Brute-force lockout mechanism",
          ],
        },
        {
          title: "CCTV Module",
          icon: "Camera",
          items: [
            "Hikvision ISAPI with Digest Authentication",
            "Concurrent snapshot capture (up to 7 cameras)",
            "Image collage compositor",
            "Configurable delivery schedule",
            "Per-camera enable/disable control",
          ],
        },
        {
          title: "Server Agent Module",
          icon: "ServerCog",
          items: [
            "Real-time CPU, RAM, disk metrics via /proc",
            "systemd service management (start/stop/restart)",
            "journalctl log retrieval per service",
            "Custom alert thresholds",
          ],
        },
        {
          title: "Security & Data Layer",
          icon: "ShieldCheck",
          items: [
            "PostgreSQL for sessions, audit log, user roles",
            "bcrypt PIN hashing",
            "3-day session expiration",
            "Cloudflare Tunnel (zero-trust, mTLS)",
          ],
        },
      ],
    },
    keyImplementations: [
      {
        title: "CCTV Surveillance Engine",
        icon: "Camera",
        points: [
          "Direct DVR integration via Hikvision ISAPI with Digest Auth — no cloud middleman.",
          "Concurrent snapshot capture from up to 7 cameras using Go goroutines.",
          "Images composited into a single collage and delivered to Telegram on schedule.",
        ],
        result: "Real-time CCTV monitoring with zero subscription cost.",
      },
      {
        title: "Server Agent via Telegram",
        icon: "ServerCog",
        points: [
          "Reads real-time CPU, RAM, and disk metrics directly from /proc.",
          "Controls any systemd service (start/stop/restart) via Telegram command.",
          "Retrieves journalctl logs per service for on-demand troubleshooting.",
        ],
        result: "Full server control from anywhere, without SSH or VPN.",
      },
      {
        title: "Security Architecture",
        icon: "ShieldCheck",
        points: [
          "Role-based access (admin/user) with 6-digit PIN and bcrypt hashing.",
          "3-day session tokens with automatic expiry and lockout after 3 failed attempts.",
          "Complete audit trail stored in PostgreSQL for every action taken.",
        ],
        result: "Multi-user safe with zero credential exposure.",
      },
      {
        title: "Zero-Trust Networking",
        icon: "Lock",
        points: [
          "Cloudflare Tunnel routes all traffic with mTLS — no open ports on the home network.",
          "Single binary deployment on WSL2 Ubuntu via systemd.",
          "No VPN required for remote access.",
        ],
        result: "Secure public reachability with minimal attack surface.",
      },
    ],
    achievements: [
      "Replaced 3 commercial monitoring tools, saving $40+/month.",
      "Sub-second alert response time for critical server and CCTV events.",
      "6+ months of uninterrupted production uptime.",
      "Zero port exposure — home network fully protected.",
      "Open source: available for community learning and contribution.",
    ],
    demonstrates: [
      "Systems programming in Go with concurrent goroutine design.",
      "Hardware integration via vendor API (Hikvision ISAPI).",
      "Security-first design: auth, sessions, RBAC, audit trail.",
      "Zero-trust networking with Cloudflare Tunnel.",
      "Self-directed problem solving and end-to-end product ownership.",
    ],
  },
  category: "Infrastructure",
  techStack: [
    "Go",
    "PostgreSQL",
    "Telegram Bot API",
    "Hikvision ISAPI",
    "systemd",
    "Cloudflare Tunnel",
    "WSL2 Ubuntu",
  ],
  image: "/images/projects/sentinel-go.jpg",
  githubUrl: "https://github.com/fallenguava/sentinel-go",
  preview: {
    type: "cover",
    tagline: "CCTV surveillance and server ops, unified in Telegram",
    mockup: "terminal",
  },
};
