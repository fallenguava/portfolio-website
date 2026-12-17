/**
 * Creates the preview media of every project that declares `preview`.
 *
 *   npm run previews                 # only media that is missing
 *   npm run previews -- aurexa ledgr # (re)generate these projects
 *   npm run previews -- --all        # regenerate everything
 *
 * `preview.type === "screenshot"` opens the live site and captures the first
 * screen, plus a scroll-through MP4 when the project has `video`.
 * `"cover"` renders a branded cover (see cover-template.ts).
 *
 * Needs Chromium (CHROME_PATH, or the newest browser in the Playwright cache:
 * `npx playwright-core install chromium`) and, for videos, ffmpeg (FFMPEG_PATH,
 * `ffmpeg` on PATH, or `npm i -D ffmpeg-static`).
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import type { Browser } from "playwright-core";
import { projects } from "../../src/content";
import { categoryVisuals } from "../../src/lib/project-categories";
import type { Project } from "../../src/types/portfolio";
import {
  VIEWPORT,
  findChrome,
  findFfmpeg,
  recordScroll,
  screenshot,
} from "./capture";
import { renderCover } from "./cover-template";

const ROOT = path.resolve(__dirname, "../..");
const publicPath = (src: string) => path.join(ROOT, "public", src);

async function cover(browser: Browser, project: Project, out: string) {
  if (project.preview?.type !== "cover") return;
  const page = await browser.newPage({ viewport: VIEWPORT });
  await page.setContent(
    renderCover({
      title: project.title,
      tagline: project.preview.tagline,
      techStack: project.techStack,
      mockup: project.preview.mockup,
      accent: categoryVisuals[project.category].coverAccent,
    }),
    { waitUntil: "networkidle" },
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type: "jpeg", quality: 82 });
  await page.close();
}

async function generate(browser: Browser, project: Project, force: boolean) {
  const preview = project.preview!;
  const image = publicPath(project.image);
  fs.mkdirSync(path.dirname(image), { recursive: true });

  if (preview.type === "cover") {
    if (force || !fs.existsSync(image)) {
      await cover(browser, project, image);
      console.log(`✓ ${project.id}: cover`);
    }
    return;
  }

  const url = preview.url ?? project.liveUrl;
  if (!url) throw new Error(`${project.id}: screenshot preview needs a url or liveUrl`);
  if (force || !fs.existsSync(image)) {
    await screenshot(browser, url, image, preview.hide);
    console.log(`✓ ${project.id}: screenshot`);
  }
  if (project.video && (force || !fs.existsSync(publicPath(project.video)))) {
    if (!findFfmpeg()) {
      console.warn(`! ${project.id}: skipped video, ffmpeg not found`);
      return;
    }
    await recordScroll(browser, url, publicPath(project.video), { hide: preview.hide });
    console.log(`✓ ${project.id}: video`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes("--all");
  const ids = new Set(args.filter((arg) => !arg.startsWith("--")));

  const unknown = [...ids].filter((id) => !projects.some((p) => p.id === id));
  if (unknown.length) throw new Error(`Unknown project id(s): ${unknown.join(", ")}`);

  const targets = projects.filter(
    (project) => project.preview && (ids.size === 0 || ids.has(project.id)),
  );
  const force = all || ids.size > 0;

  const browser = await chromium.launch({
    executablePath: findChrome(),
    args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"],
  });
  try {
    for (const project of targets) await generate(browser, project, force);
  } finally {
    await browser.close();
  }
  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
