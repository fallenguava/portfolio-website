import type { Project } from "@/types/portfolio";

export const kopiLima: Project = {
  id: "kopi-lima",
  title: "Kopi Lima",
  shortDescription:
    "A modern coffee shop web application with online ordering capabilities built with Laravel.",
  longDescription:
    "Kopi Lima is a beautifully designed coffee shop web application built with Laravel. The platform features a modern UI for browsing the coffee menu, placing orders online, and managing the shop's inventory. The system includes an admin dashboard for order management, product catalog CRUD operations, and user authentication with role-based access control.",
  category: "Web Dev",
  techStack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Alpine.js"],
  image: "/images/projects/kopi-lima.jpg",
  video: "/videos/projects/kopi-lima.mp4",
  liveUrl: "https://kopilima.vercel.app",
  preview: { type: "screenshot" },
};
