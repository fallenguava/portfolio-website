"use client";

import { useState } from "react";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

type GalleryItem =
  | { kind: "video"; src: string; poster: string; alt: string }
  | { kind: "image"; src: string; alt: string };

function galleryItems(project: Project): GalleryItem[] {
  const items: GalleryItem[] = [];
  if (project.video) {
    items.push({
      kind: "video",
      src: project.video,
      poster: project.image,
      alt: `${project.title} video preview`,
    });
  }
  items.push({ kind: "image", src: project.image, alt: `${project.title} preview` });
  for (const media of project.gallery ?? []) {
    items.push({ kind: "image", src: media.src, alt: media.alt });
  }
  return items;
}

/** Main viewer plus thumbnails for the project's video, image and gallery. */
export function ProjectGallery({ project }: { project: Project }) {
  const items = galleryItems(project);
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="space-y-2">
      {/* Intrinsic size (not `fill`): the dialog is a height-capped grid,
          and an empty `fill` wrapper would collapse to zero height. */}
      <div className="overflow-hidden rounded-lg border border-border/60 bg-muted">
        {current.kind === "video" ? (
          <video
            key={current.src}
            src={current.src}
            poster={current.poster}
            muted
            loop
            playsInline
            autoPlay
            controls
            className="aspect-16/10 h-auto w-full object-cover object-top"
          />
        ) : (
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            width={1440}
            height={900}
            sizes="(max-width: 768px) 100vw, 720px"
            className="aspect-16/10 h-auto w-full object-cover object-top"
          />
        )}
      </div>

      {items.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {items.map((item, index) => (
            <button
              key={`${item.kind}-${item.src}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${item.alt}`}
              aria-pressed={index === active}
              className={cn(
                "relative aspect-16/10 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-all",
                index === active
                  ? "border-blue-500"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={item.kind === "video" ? item.poster : item.src}
                alt=""
                fill
                sizes="96px"
                className="object-cover object-top"
              />
              {item.kind === "video" && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <PlayCircle className="h-6 w-6 text-white" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
