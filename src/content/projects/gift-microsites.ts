import type { Project } from "@/types/portfolio";

export const giftMicrosites: Project = {
  id: "gift-microsites",
  title: "Interactive Gift Microsites",
  shortDescription:
    "Two story-driven microsites made as personal gifts: a PIN-locked journey through memories and a playful scroll experience with particles and motion.",
  longDescription:
    "Two small, personal web experiences where the focus is on storytelling and motion rather than features.\n\nPIN-locked memory journey (vanilla HTML, CSS and JavaScript):\n• Opens with a PIN screen, then walks through a prelude, 15 memories and a closing letter\n• All text and images come from a single data file, so content can be changed without touching the logic\n\nScroll experience (Next.js + TypeScript):\n• Date gate before the experience starts\n• Particle background, floating hearts and a scroll progress indicator\n• Section animations with GSAP and Framer Motion",
  category: "Web Dev",
  techStack: [
    "Next.js",
    "TypeScript",
    "GSAP",
    "Framer Motion",
    "tsParticles",
    "JavaScript",
  ],
  image: "/images/projects/gift-microsites.jpg",
  preview: {
    type: "cover",
    tagline: "Storytelling and motion, made for one person",
    mockup: "design",
  },
};
