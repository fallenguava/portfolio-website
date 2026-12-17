"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectMediaProps {
  image: string;
  video?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

/**
 * Project preview: the image, with the muted video loop on top when the
 * project has one. The video only loads once the card is near the viewport,
 * plays while visible and pauses when scrolled away. Visitors who prefer
 * reduced motion get the still image.
 */
export function ProjectMedia({
  image,
  video,
  alt,
  sizes,
  priority = false,
  className,
}: ProjectMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!video || !container) return;
    if (window.matchMedia(reducedMotionQuery).matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const element = videoRef.current;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          element?.play().catch(() => {});
        } else {
          element?.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.15 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [video]);

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden bg-muted", className)}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top"
      />
      {video && shouldLoad && (
        <video
          ref={videoRef}
          src={video}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setIsPlaying(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700",
            isPlaying ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}
