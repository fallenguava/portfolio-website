import type { IconName } from "@/lib/icons";
import type { SkillIconName } from "@/lib/skill-icons";
import type { ProjectCategory } from "@/lib/project-categories";

export type { IconName, ProjectCategory };

export interface Project {
  /** Unique, URL-safe id. Also the file name in `src/content/projects/`. */
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  caseStudy?: ProjectCaseStudy;
  category: ProjectCategory;
  techStack: string[];
  /** Preview image under `/public`, e.g. `/images/projects/<id>.jpg` (16:10). */
  image: string;
  /**
   * Short muted loop (16:10 MP4) that plays on the card while it is visible,
   * e.g. `/videos/projects/<id>.mp4`. `image` is its poster.
   */
  video?: string;
  /** Extra screenshots shown in the project dialog. */
  gallery?: ProjectMedia[];
  /** Shown in the large "Featured" cards at the top of the Projects section. */
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  /**
   * How `npm run previews` produces `image` (and `video`, for screenshots).
   * Leave out when the media is provided by hand.
   */
  preview?: ProjectPreview;
}

export interface ProjectMedia {
  src: string;
  alt: string;
}

/** Mockup drawn on a generated cover. */
export type CoverMockup =
  | "browser"
  | "phone"
  | "terminal"
  | "design"
  | "chart"
  | "brand";

export type ProjectPreview =
  /**
   * Screenshot of `url` (defaults to the project's `liveUrl`). Elements that
   * match a `hide` CSS selector (popups, cookie banners) are hidden first.
   * When the project has `video`, a scroll-through of the page is recorded.
   */
  | { type: "screenshot"; url?: string; hide?: string[] }
  /** Generated cover: title, tagline, tech stack and a mockup. */
  | { type: "cover"; tagline: string; mockup: CoverMockup };

export interface ProjectCaseStudyHighlight {
  label: string;
  value: string;
  emphasis?: "high" | "medium";
  icon?: IconName;
}

export interface ProjectCaseStudyLayer {
  title: string;
  icon?: IconName;
  items: string[];
}

export interface ProjectCaseStudyImplementation {
  title: string;
  icon?: IconName;
  points: string[];
  result: string;
}

export interface ProjectCaseStudy {
  overview: string[];
  problem: string[];
  solution: string[];
  architecture: {
    title: string;
    layers: ProjectCaseStudyLayer[];
  };
  keyImplementations: ProjectCaseStudyImplementation[];
  achievements: string[];
  demonstrates: string[];
  highlights: ProjectCaseStudyHighlight[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  techStack: string[];
  link?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  /** Key in `src/lib/skill-icons.tsx`. */
  icon: SkillIconName;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: IconName;
  label: string;
}

export interface CertificateTag {
  label: string;
  icon: IconName;
}

export interface Certificate {
  id: string;
  badge: string;
  title: string;
  description: string;
  tags: CertificateTag[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface NavLink {
  name: string;
  href: `#${string}`;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}
