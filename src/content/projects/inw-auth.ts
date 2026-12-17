import type { Project } from "@/types/portfolio";

export const inwAuth: Project = {
  id: "inw-auth",
  title: "INW Auth System",
  shortDescription:
    "Session-based authentication API in Fastify and PostgreSQL built on Clean Architecture, with a React + TypeScript frontend.",
  longDescription:
    "A full-stack authentication system built to practise clean, testable backend design.\n\nBackend (Fastify + TypeScript):\n• Layered architecture: routes → services → repositories → PostgreSQL\n• Services depend on a repository interface, not on PostgreSQL, so the database can be swapped without touching business logic\n• Cookie sessions stored in PostgreSQL, passwords hashed with bcrypt\n• Auth middleware, input validation, custom error classes and a global error handler\n\nFrontend:\n• React + TypeScript on Vite\n• shadcn/ui (Radix) components and React Hook Form for forms",
  category: "Web Dev",
  techStack: [
    "Fastify",
    "TypeScript",
    "PostgreSQL",
    "React",
    "Vite",
    "Clean Architecture",
  ],
  image: "/images/projects/inw-auth.jpg",
  preview: {
    type: "cover",
    tagline: "Clean Architecture authentication, end to end",
    mockup: "terminal",
  },
};
