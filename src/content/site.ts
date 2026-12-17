import { personalInfo } from "./profile";

const title = `${personalInfo.name} | ${personalInfo.role}`;
const shortDescription =
  "A Computer Science student at BINUS University passionate about creating innovative, user-friendly applications.";

export const siteConfig = {
  url: "https://winandahartadi.cloud",
  name: `${personalInfo.name} Portfolio`,
  title,
  titleTemplate: `%s | ${personalInfo.name}`,
  description:
    "A Computer Science student at BINUS University passionate about creating innovative, user-friendly applications that bridge the gap between technology and everyday life.",
  shortDescription,
  ogImage: personalInfo.portrait,
  footerTagline: "Fullstack Developer crafting scalable and elegant products.",
  /** Social links (by `name`) shown in the footer. */
  footerSocials: ["GitHub", "LinkedIn", "Instagram"],
};
