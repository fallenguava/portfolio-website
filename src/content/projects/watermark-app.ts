import type { Project } from "@/types/portfolio";

export const watermarkApp: Project = {
  id: "watermark-app",
  title: "Watermark",
  shortDescription:
    "Lightweight Android app that stamps transparent PNG logos onto photos and videos, fully offline, organised into per-product albums.",
  longDescription:
    "An Android app for putting a logo on product photos and videos quickly, without uploading anything.\n\nFeatures:\n• Logo library with position (four corners or center), size and opacity\n• Pick many photos and videos, or share straight from the gallery or WhatsApp\n• Batch processing of up to 20 files with a time estimate, cancel and retry\n• Albums per product, with photos and videos together in one folder; files can be moved, renamed and deleted\n• Built-in viewer with zoom, video playback and sharing\n\nEngineering:\n✓ Kotlin with Jetpack Compose (Material 3)\n✓ Media3 Transformer for on-device video processing\n✓ Every push is tested on an Android emulator in CI and, if it passes, released as an installable APK automatically",
  category: "Mobile",
  techStack: [
    "Kotlin",
    "Jetpack Compose",
    "Media3",
    "Coroutines",
    "GitHub Actions",
  ],
  image: "/images/projects/watermark-app.jpg",
  preview: {
    type: "cover",
    tagline: "Offline logo watermarks for photos and videos",
    mockup: "phone",
  },
};
