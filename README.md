# Portfolio — Winanda Hartadi

Personal portfolio built with Next.js 16 (App Router), React 19, Tailwind CSS v4
and shadcn/ui. Deployed on Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
npm run previews   # create missing project preview images
```

## Where things are

| What | Where |
| --- | --- |
| All text and data (profile, experience, skills, certificates, section headings, SEO) | `src/content/` |
| One file per project, plus the display order | `src/content/projects/` |
| Types for all content | `src/types/portfolio.ts` |
| Project categories, their colours and the filter bar | `src/lib/project-categories.ts` |
| Icons that content can reference by name | `src/lib/icons.ts` |
| Page sections | `src/components/sections/` |
| Project card, dialog and case study | `src/components/projects/` |
| Navbar, footer, theme | `src/components/layout/` |
| Building blocks (section shell, container, lists, animations) | `src/components/shared/` |
| shadcn/ui primitives | `src/components/ui/` |
| Preview image and video generator | `scripts/previews/` |

Components never hard-code copy: change text in `src/content/` and the page follows.

## Add a project

1. Copy any file in `src/content/projects/` to `<id>.ts` and edit it.
   - `category` must be one of `PROJECT_CATEGORIES`; TypeScript will tell you.
   - `caseStudy` is optional. Without it, the dialog shows `longDescription`.
   - Icons in `caseStudy` must exist in `src/lib/icons.ts`; TypeScript will tell you.
   - Leave out `githubUrl` for private repositories.
   - `featured: true` puts it in the large cards at the top of Projects.
2. Add it to the list in `src/content/projects/index.ts` (the list order is the display order).
3. Media:
   - `image: "/images/projects/<id>.jpg"` (16:10) is required.
   - `video: "/videos/projects/<id>.mp4"` (optional) plays on the card while it is visible.
   - `gallery: [{ src, alt }]` (optional) adds screenshots to the project dialog.
4. Tell the generator how to make the media with `preview`, then run `npm run previews`:
   - `{ type: "screenshot" }` captures the first screen of `liveUrl` (or `url`), and records a
     10-second scroll-through when `video` is set. `hide: ["<css selector>"]` hides popups or
     cookie banners first.
   - `{ type: "cover", tagline: "…", mockup: "browser" }` renders a branded cover.
     Mockups: `browser`, `phone`, `terminal`, `design`, `chart`, `brand`.
   - Leave `preview` out to supply the media by hand (e.g. screenshots of an app you ran locally;
     `scripts/previews/capture.ts` exports `screenshot`, `recordScroll` and `encodeVideo` for that).

`npm run previews` only creates media that is missing.
`npm run previews -- <id> <id>` regenerates specific projects, and `-- --all` regenerates every one.
It needs Chromium (set `CHROME_PATH`, or `npx playwright-core install chromium`) and, for
videos, ffmpeg (`ffmpeg` on PATH, `FFMPEG_PATH`, or `npm i -D ffmpeg-static`).

## Add a category

Add it to `PROJECT_CATEGORIES` in `src/lib/project-categories.ts` and give it an entry in
`categoryVisuals`. Filters only appear for categories that have at least one project.

## Environment

See `.env.example`. `TELEGRAM_BOT_TOKEN` and `ADMIN_CHAT_ID` are used by
`/api/notify-telegram` to forward contact-form messages.
