import type { Project } from "@/types/portfolio";

export const theFonbuk: Project = {
  id: "the-fonbuk",
  title: "The Fonbuk",
  shortDescription:
    "A clean, responsive web application built with vanilla HTML/CSS and Bootstrap components.",
  longDescription:
    "The Fonbuk is a web application built using vanilla HTML, CSS, and Bootstrap. It showcases a clean and functional phone directory application with search, filter, and CRUD functionalities. The project emphasizes responsive design principles and clean code architecture using only fundamental web technologies.",
  category: "Web Dev",
  techStack: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
  image: "/images/projects/the-fonbuk.jpg",
  // Screenshots of the app running locally, with sample contacts.
  gallery: [
    {
      src: "/images/projects/the-fonbuk-welcome.jpg",
      alt: "The Fonbuk welcome screen",
    },
  ],
};
