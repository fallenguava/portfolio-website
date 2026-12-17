import type { CoverMockup } from "../../src/types/portfolio";

const COVER_WIDTH = 1440;
const COVER_HEIGHT = 900;

export interface CoverInput {
  title: string;
  tagline: string;
  techStack: string[];
  mockup: CoverMockup;
  /** Hex colour, e.g. "#0ea5e9". */
  accent: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Deterministic pseudo-random numbers so a cover looks the same every run. */
function seeded(seedText: string) {
  let seed = 0;
  for (const char of seedText) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

/** Full HTML document for one 1440×900 cover image. */
export function renderCover(input: CoverInput): string {
  const rand = seeded(input.title);
  const title = escapeHtml(input.title);
  const titleSize =
    input.title.length > 30 ? 70 : input.title.length > 20 ? 82 : 96;
  const chips = input.techStack
    .slice(0, 5)
    .map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`)
    .join("");

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Manrope:wght@500;600;700&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet" />
<style>
  :root { --accent: ${input.accent}; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: ${COVER_WIDTH}px; height: ${COVER_HEIGHT}px; overflow: hidden;
    font-family: "Manrope", sans-serif; color: #e8edf7;
    background:
      radial-gradient(900px 600px at 88% 18%, color-mix(in srgb, var(--accent) 38%, transparent), transparent 70%),
      radial-gradient(700px 500px at 0% 100%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%),
      #0a0f1c;
    position: relative;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse at 70% 40%, black 20%, transparent 75%);
  }
  .copy { position: absolute; left: 96px; top: 0; bottom: 0; width: 640px;
    display: flex; flex-direction: column; justify-content: center; gap: 28px; z-index: 2; }
  h1 { font-family: "Sora", sans-serif; font-weight: 700; font-size: ${titleSize}px;
    line-height: 1.04; letter-spacing: -0.03em; color: #fff; }
  p.tagline { font-size: 30px; line-height: 1.4; color: #aeb8cc; font-weight: 500; max-width: 600px; }
  .chips { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
  .chip { font-size: 21px; font-weight: 600; padding: 10px 20px; border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.06); color: #dbe3f2; }
  .stage { position: absolute; left: 800px; top: 0; right: 0; bottom: 0; z-index: 1; }

  /* shared mockup bits */
  .bar { height: 14px; border-radius: 7px; background: rgba(255,255,255,0.12); }
  .bar.a { background: color-mix(in srgb, var(--accent) 75%, white 0%); }
  .bar.soft { background: color-mix(in srgb, var(--accent) 35%, transparent); }
  .card { border-radius: 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); padding: 20px; }

  /* browser */
  .browser { position: absolute; left: 0; top: 150px; width: 760px; height: 600px; border-radius: 22px;
    background: #111827; border: 1px solid rgba(255,255,255,0.12);
    box-shadow: 0 40px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04); overflow: hidden; }
  .browser .top { height: 54px; display: flex; align-items: center; gap: 10px; padding: 0 22px;
    background: #0d1322; border-bottom: 1px solid rgba(255,255,255,0.07); }
  .dot { width: 13px; height: 13px; border-radius: 99px; background: #334155; }
  .url { margin-left: 18px; height: 28px; width: 360px; border-radius: 8px; background: rgba(255,255,255,0.06); }
  .browser .body { display: grid; grid-template-columns: 150px 1fr; height: calc(100% - 54px); }
  .side { padding: 24px 18px; display: flex; flex-direction: column; gap: 16px; border-right: 1px solid rgba(255,255,255,0.06); }
  .main { padding: 26px; display: flex; flex-direction: column; gap: 20px; }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .stat .big { height: 26px; width: 70%; border-radius: 8px; margin-top: 14px; background: rgba(255,255,255,0.85); }
  .chart { height: 220px; display: flex; align-items: flex-end; gap: 14px; padding: 22px; }
  .chart .col { flex: 1; border-radius: 8px 8px 3px 3px;
    background: linear-gradient(to top, color-mix(in srgb, var(--accent) 40%, transparent), var(--accent)); }

  /* phone */
  .phone { position: absolute; width: 330px; height: 680px; border-radius: 52px; background: #0d1322;
    border: 10px solid #1e293b; box-shadow: 0 40px 120px rgba(0,0,0,0.6); overflow: hidden; padding: 56px 22px 22px;
    display: flex; flex-direction: column; gap: 16px; }
  .phone::before { content: ""; position: absolute; top: 16px; left: 50%; width: 110px; height: 26px;
    transform: translateX(-50%); border-radius: 99px; background: #000; }
  .row { display: flex; align-items: center; gap: 14px; }
  .avatar { width: 46px; height: 46px; border-radius: 14px; flex: none;
    background: color-mix(in srgb, var(--accent) 55%, transparent); }

  /* terminal */
  .term { position: absolute; left: 0; top: 170px; width: 720px; height: 560px; border-radius: 22px;
    background: #070b14; border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 40px 120px rgba(0,0,0,0.6); overflow: hidden; }
  .term .top { height: 50px; display: flex; align-items: center; gap: 10px; padding: 0 22px; background: #0b1120; }
  .term .lines { padding: 30px 32px; display: flex; flex-direction: column; gap: 16px; }
  .line { display: flex; gap: 12px; align-items: center; }
  .ln { width: 26px; font: 500 16px "JetBrains Mono", monospace; color: #3b4660; text-align: right; }
  .tok { height: 13px; border-radius: 4px; }

  /* design */
  .board { position: absolute; width: 210px; height: 430px; border-radius: 30px; background: #111827;
    border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 30px 90px rgba(0,0,0,0.5); padding: 30px 16px;
    display: flex; flex-direction: column; gap: 14px; }

  /* chart */
  .plot { position: absolute; left: 0; top: 160px; width: 700px; height: 580px; border-radius: 22px;
    background: rgba(13,19,34,0.9); border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 40px 120px rgba(0,0,0,0.55); }
  .pt { position: absolute; width: 14px; height: 14px; border-radius: 99px; }

  /* brand */
  .emblem { position: absolute; left: 90px; top: 170px; width: 520px; height: 520px; border-radius: 999px;
    display: grid; place-items: center; border: 2px solid color-mix(in srgb, var(--accent) 60%, transparent);
    background: radial-gradient(circle, color-mix(in srgb, var(--accent) 30%, transparent), transparent 70%); }
  .emblem .inner { width: 360px; height: 360px; border-radius: 999px; display: grid; place-items: center;
    background: color-mix(in srgb, var(--accent) 22%, #0a0f1c); border: 1px solid rgba(255,255,255,0.15);
    font: 700 150px "Sora", sans-serif; color: #fff; letter-spacing: -0.04em; }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="copy">
    <h1>${title}</h1>
    <p class="tagline">${escapeHtml(input.tagline)}</p>
    <div class="chips">${chips}</div>
  </div>
  <div class="stage">${renderMockup(input, rand)}</div>
</body>
</html>`;
}

function renderMockup(input: CoverInput, rand: () => number): string {
  const pct = (min: number, max: number) =>
    `${Math.round(min + rand() * (max - min))}%`;

  switch (input.mockup) {
    case "browser": {
      const navItems = Array.from(
        { length: 6 },
        (_, i) =>
          `<div class="bar ${i === 1 ? "a" : ""}" style="width:${pct(55, 95)}"></div>`,
      ).join("");
      const layouts = [browserDashboard, browserTable, browserLanding];
      const content = layouts[Math.floor(rand() * layouts.length)](pct);
      return `<div class="browser">
        <div class="top"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url"></span></div>
        <div class="body">
          <div class="side">${navItems}</div>
          <div class="main">${content}</div>
        </div>
      </div>`;
    }
    case "phone": {
      const rows = Array.from(
        { length: 6 },
        (_, i) => `<div class="card row" style="padding:14px">
          <div class="avatar" style="${i % 2 ? "opacity:.55" : ""}"></div>
          <div style="flex:1;display:flex;flex-direction:column;gap:9px">
            <div class="bar" style="width:${pct(55, 90)};background:rgba(255,255,255,0.75)"></div>
            <div class="bar" style="width:${pct(35, 70)};height:10px"></div>
          </div></div>`,
      ).join("");
      return `<div class="phone" style="left:150px;top:110px;transform:rotate(-4deg)">
        <div class="bar" style="width:55%;height:24px;background:rgba(255,255,255,0.85)"></div>
        <div class="card" style="background:color-mix(in srgb, var(--accent) 30%, transparent);height:120px"></div>
        ${rows}
      </div>`;
    }
    case "terminal": {
      const palette = [
        "var(--accent)",
        "#94a3b8",
        "#f59e0b",
        "#34d399",
        "#64748b",
        "#e2e8f0",
      ];
      const lines = Array.from({ length: 13 }, (_, i) => {
        const indent = [0, 1, 1, 2, 2, 1, 0][Math.floor(rand() * 7)] * 34;
        const tokens = Array.from(
          { length: 1 + Math.floor(rand() * 4) },
          () =>
            `<span class="tok" style="width:${40 + Math.round(rand() * 130)}px;background:${palette[Math.floor(rand() * palette.length)]};opacity:.85"></span>`,
        ).join("");
        return `<div class="line"><span class="ln">${i + 1}</span><span style="width:${indent}px"></span>${tokens}</div>`;
      }).join("");
      return `<div class="term">
        <div class="top"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>
        <div class="lines">${lines}</div>
      </div>`;
    }
    case "design": {
      const board = (left: number, top: number, rotate: number) => `
        <div class="board" style="left:${left}px;top:${top}px;transform:rotate(${rotate}deg)">
          <div class="bar" style="width:60%;height:18px;background:rgba(255,255,255,0.8)"></div>
          <div class="card" style="height:140px;background:color-mix(in srgb, var(--accent) 45%, transparent)"></div>
          <div class="bar" style="width:${pct(50, 90)}"></div>
          <div class="bar" style="width:${pct(40, 80)}"></div>
          <div class="card" style="height:70px"></div>
          <div class="bar a" style="width:50%;height:34px;border-radius:12px;margin-top:auto"></div>
        </div>`;
      return board(40, 150, -6) + board(250, 220, 0) + board(440, 130, 6);
    }
    case "chart": {
      const clusters = [
        [180, 380],
        [420, 220],
        [500, 430],
      ];
      const points = clusters
        .flatMap(([cx, cy], c) =>
          Array.from({ length: 16 }, () => {
            const x = cx + (rand() - 0.5) * 150;
            const y = cy + (rand() - 0.5) * 130;
            const color = ["var(--accent)", "#38bdf8", "#f59e0b"][c];
            return `<span class="pt" style="left:${x}px;top:${y}px;background:${color};box-shadow:0 0 18px ${color}"></span>`;
          }),
        )
        .join("");
      return `<div class="plot">
        <svg width="700" height="580" style="position:absolute;inset:0">
          <g stroke="rgba(255,255,255,0.08)">${Array.from({ length: 6 }, (_, i) => `<line x1="60" x2="660" y1="${80 + i * 85}" y2="${80 + i * 85}"/>`).join("")}</g>
          <polyline fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" opacity=".9"
            points="${Array.from({ length: 10 }, (_, i) => `${70 + i * 64},${470 - i * 30 - rand() * 50}`).join(" ")}"/>
        </svg>
        ${points}
      </div>`;
    }
    case "brand": {
      const words = input.title.split(/\s+/);
      const initials = (
        words.length > 1
          ? words.map((word) => word[0]).join("")
          : (input.title.match(/[A-Z]/g) ?? [input.title[0]]).join("")
      )
        .slice(0, 2)
        .toUpperCase();
      return `<div class="emblem"><div class="inner">${escapeHtml(initials)}</div></div>`;
    }
  }
}

type Pct = (min: number, max: number) => string;

const heading = (width: string) =>
  `<div class="bar" style="width:${width};height:22px;background:rgba(255,255,255,0.8)"></div>`;

function browserDashboard(pct: Pct) {
  const stats = Array.from(
    { length: 3 },
    () =>
      `<div class="card stat"><div class="bar" style="width:${pct(40, 70)}"></div><div class="big"></div></div>`,
  ).join("");
  const cols = Array.from(
    { length: 9 },
    () => `<div class="col" style="height:${pct(25, 100)}"></div>`,
  ).join("");
  return `${heading("38%")}<div class="stats">${stats}</div><div class="card chart">${cols}</div>`;
}

function browserTable(pct: Pct) {
  const rows = Array.from(
    { length: 7 },
    (_, i) => `<div style="display:grid;grid-template-columns:2fr 1fr 1fr 90px;gap:18px;align-items:center;padding:14px 4px;border-bottom:1px solid rgba(255,255,255,0.06)">
      <div class="bar" style="width:${pct(50, 90)};${i === 0 ? "background:rgba(255,255,255,0.5)" : ""}"></div>
      <div class="bar" style="width:${pct(40, 80)}"></div>
      <div class="bar" style="width:${pct(30, 70)}"></div>
      <div class="bar ${i === 0 ? "" : "soft"}" style="height:24px;border-radius:999px"></div>
    </div>`,
  ).join("");
  return `<div style="display:flex;justify-content:space-between;align-items:center">${heading("34%")}
      <div class="bar a" style="width:120px;height:34px;border-radius:10px"></div></div>
    <div class="card" style="padding:10px 18px">${rows}</div>`;
}

function browserLanding(pct: Pct) {
  const tiles = Array.from(
    { length: 3 },
    () =>
      `<div class="card" style="display:flex;flex-direction:column;gap:12px"><div class="avatar"></div><div class="bar" style="width:${pct(60, 90)}"></div><div class="bar" style="width:${pct(40, 70)};height:10px"></div></div>`,
  ).join("");
  return `<div class="card" style="height:250px;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:34px;
      background:linear-gradient(135deg, color-mix(in srgb, var(--accent) 45%, transparent), rgba(255,255,255,0.03))">
      <div class="bar" style="width:62%;height:30px;background:rgba(255,255,255,0.9)"></div>
      <div class="bar" style="width:44%;height:30px;background:rgba(255,255,255,0.9)"></div>
      <div class="bar" style="width:52%"></div>
      <div style="display:flex;gap:14px;margin-top:8px"><div class="bar a" style="width:150px;height:40px;border-radius:10px;background:#fff"></div><div class="bar" style="width:150px;height:40px;border-radius:10px"></div></div>
    </div>
    <div class="stats">${tiles}</div>`;
}
