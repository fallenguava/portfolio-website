import type { NavLink } from "@/types/portfolio";

/** Section links in the navbar. The name in the navbar already links home. */
export const navLinks: NavLink[] = [
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Certificates", href: "#certificates" },
];

/** The navbar's call to action. */
export const navCta: NavLink = { name: "Get in touch", href: "#contact" };
