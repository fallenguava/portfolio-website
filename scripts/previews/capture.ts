/**
 * Browser helpers for capturing project previews: screenshots and short,
 * smooth MP4 loops. Exported so one-off scripts (e.g. for an app running on
 * localhost) can reuse them.
 */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Browser, BrowserContext, Page } from "playwright-core";

export const VIEWPORT = { width: 1440, height: 900 };
export const VIDEO_SIZE = { width: 960, height: 600 };
export const VIDEO_FPS = 30;
const JPEG_QUALITY = 82;

/** Fallback fonts for CJK and Thai text on sites that rely on system fonts. */
const FALLBACK_FONTS_CSS =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&family=Noto+Sans+Thai:wght@400;700&display=block";

export function findChrome(): string | undefined {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = path.join(os.homedir(), ".cache", "ms-playwright");
  if (!fs.existsSync(cache)) return undefined;
  return fs
    .readdirSync(cache)
    .filter((dir) => /^chromium-\d+$/.test(dir))
    .sort((a, b) => Number(b.split("-")[1]) - Number(a.split("-")[1]))
    .map((dir) => path.join(cache, dir, "chrome-linux64", "chrome"))
    .find((file) => fs.existsSync(file));
}

/** FFMPEG_PATH, then `ffmpeg-static` if installed, then `ffmpeg` on PATH. */
export function findFfmpeg(): string | undefined {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  try {
    // Optional dependency: `npm i -D ffmpeg-static` if ffmpeg is not installed.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const bundled = require("ffmpeg-static") as string | null;
    if (bundled && fs.existsSync(bundled)) return bundled;
  } catch {
    // not installed
  }
  const which = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  return which.status === 0 ? "ffmpeg" : undefined;
}

export function newContext(browser: Browser): Promise<BrowserContext> {
  // bypassCSP: sites with a strict Content-Security-Policy would block the
  // fallback fonts below.
  return browser.newContext({ viewport: VIEWPORT, locale: "en-US", bypassCSP: true });
}

let fallbackFontFaces: Promise<string> | undefined;

/**
 * @font-face rules for the Thai and Chinese subsets of Noto Sans, renamed to
 * one family. Each face has a `unicode-range`, so the family only ever
 * renders Thai/CJK characters.
 */
function getFallbackFontFaces(): Promise<string> {
  fallbackFontFaces ??= fetch(FALLBACK_FONTS_CSS, {
    // Google serves woff2 with unicode-range subsets to modern browsers only.
    headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0 Safari/537.36" },
  })
    .then((response) => response.text())
    .then((css) =>
      css
        .split(/(?=\/\*[^*]+\*\/\s*@font-face)/)
        .filter((block) => /\/\*\s*(thai|\[\d+\])\s*\*\//.test(block))
        .map((block) =>
          block.replace(/font-family:[^;]+;/, "font-family: 'PreviewFallback';"),
        )
        .join("\n"),
    )
    .catch(() => "");
  return fallbackFontFaces;
}

/**
 * Makes CJK and Thai text render (headless Linux has no such system fonts)
 * and hides popups or banners matching `hide`. The fallback family is put
 * first in every element's font stack; Latin text keeps the site's fonts.
 */
export async function preparePage(page: Page, hide: string[] = []) {
  const faces = await getFallbackFontFaces();
  if (faces) {
    await page.addStyleTag({ content: faces });
    await page.evaluate(async () => {
      for (const el of document.querySelectorAll<HTMLElement>("body, body *")) {
        const family = getComputedStyle(el).fontFamily;
        if (!family.includes("PreviewFallback")) {
          el.style.fontFamily = `"PreviewFallback", ${family}`;
        }
      }
      await document.fonts.ready;
    });
  }
  if (hide.length) {
    await page.addStyleTag({
      content: `${hide.join(",")} { display: none !important; }`,
    });
  }
}

export async function screenshot(
  browser: Browser,
  url: string,
  out: string,
  hide: string[] = [],
) {
  const context = await newContext(browser);
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  await preparePage(page, hide);
  await page.waitForTimeout(2500);
  await page.screenshot({ path: out, type: "jpeg", quality: JPEG_QUALITY });
  await context.close();
}

/**
 * Encodes frames into an MP4 (H.264, no audio). `drawFrame` is called once per
 * frame and must return a JPEG; the page clock should be advanced inside it so
 * animations move at real speed regardless of how slow capturing is.
 */
export async function encodeVideo(
  out: string,
  frameCount: number,
  drawFrame: (index: number) => Promise<Buffer>,
) {
  const ffmpeg = findFfmpeg();
  if (!ffmpeg) {
    throw new Error(
      "ffmpeg not found: install it, set FFMPEG_PATH, or `npm i -D ffmpeg-static`",
    );
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const encoder = spawn(
    ffmpeg,
    [
      "-y",
      ...["-f", "image2pipe", "-framerate", String(VIDEO_FPS), "-c:v", "mjpeg", "-i", "-"],
      ...["-vf", `scale=${VIDEO_SIZE.width}:${VIDEO_SIZE.height}:flags=lanczos`],
      ...["-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p"],
      ...["-movflags", "+faststart", "-an", out],
    ],
    { stdio: ["pipe", "ignore", "pipe"] },
  );
  let stderr = "";
  encoder.stderr.on("data", (chunk) => (stderr += chunk));
  const done = new Promise<void>((resolve, reject) => {
    encoder.on("error", reject);
    encoder.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error(`ffmpeg failed:\n${stderr.slice(-2000)}`)),
    );
  });

  for (let i = 0; i < frameCount; i++) {
    const frame = await drawFrame(i);
    if (!encoder.stdin.write(frame)) {
      await new Promise((resolve) => encoder.stdin.once("drain", resolve));
    }
  }
  encoder.stdin.end();
  await done;
}

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

/**
 * Records a seamless loop of a page: hold at the top, scroll down, hold, then
 * scroll back up, so the last frame matches the first.
 */
export async function recordScroll(
  browser: Browser,
  url: string,
  out: string,
  { hide = [], seconds = 10, maxScroll = 2600 }: { hide?: string[]; seconds?: number; maxScroll?: number } = {},
) {
  const context = await newContext(browser);
  const page = await context.newPage();
  await page.clock.install();
  await page.goto(url, { waitUntil: "load", timeout: 60_000 });

  // Let the page settle and lazy content load, with time moving forward.
  const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const distance = Math.max(0, Math.min(maxScroll, scrollHeight - VIEWPORT.height));
  await page.evaluate(() => (document.documentElement.style.scrollBehavior = "auto"));
  for (let y = 0; y <= distance; y += 300) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.clock.runFor(400);
    await page.waitForTimeout(150);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.clock.runFor(1500);
  await page.waitForLoadState("networkidle").catch(() => {});
  await preparePage(page, hide);

  const frames = seconds * VIDEO_FPS;
  const hold = 0.12; // fraction of the loop spent still, at top and bottom
  const travel = 0.5 - hold;
  await encodeVideo(out, frames, async (i) => {
    const t = i / frames;
    const phase =
      t < hold ? 0
      : t < hold + travel ? easeInOut((t - hold) / travel)
      : t < 0.5 + hold ? 1
      : 1 - easeInOut((t - 0.5 - hold) / travel);
    await page.evaluate((top) => window.scrollTo(0, top), Math.round(phase * distance));
    await page.clock.runFor(1000 / VIDEO_FPS);
    return page.screenshot({ type: "jpeg", quality: 85 });
  });
  await context.close();
}
