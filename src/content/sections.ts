import type { SectionCopy } from "@/types/portfolio";

/** Headings and intro copy for each page section. */
export const sectionCopy = {
  skills: {
    label: "Technologies I Work With",
  },
  about: {
    eyebrow: "Get to know me",
    title: "About Me",
    description:
      "A passionate Computer Science student with hands-on experience building production-grade systems in Agile environments.",
  },
  certificates: {
    eyebrow: "Recognition",
    title: "Certificates",
    description:
      "A snapshot of the technical learning and milestones that continue to shape my growth.",
  },
  projects: {
    eyebrow: "My Work",
    title: "Projects",
    description:
      "A collection of projects spanning web development, UI/UX design, research, and entrepreneurship.",
  },
  contact: {
    eyebrow: "Get in Touch",
    title: "Contact Me",
    description:
      "Have a question or want to work together? Feel free to reach out!",
    pitchTitle: "Let's build something great together",
    pitch:
      "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Whether you have a question or just want to say hi, my inbox is always open.",
    formTitle: "Send me a message",
  },
} satisfies Record<string, Partial<SectionCopy> & Record<string, string>>;
