import type { Project } from "@/types/portfolio";

export const audioVideoRecording: Project = {
  id: "audio-video-recording",
  title: "Audio & Video Recording System",
  shortDescription:
    "A web-based recording system leveraging Laravel and FFMPEG for media capture and processing.",
  longDescription:
    "An advanced Audio & Video Recording System built with Laravel and integrated with FFMPEG for server-side media processing. The platform allows users to record, upload, and manage audio/video content directly from the browser. Features include real-time recording, format conversion, media compression, and a clean dashboard for managing all recorded media files.",
  category: "Web Dev",
  techStack: ["Laravel", "PHP", "FFMPEG", "JavaScript", "MySQL"],
  image: "/images/projects/audio-video-recording.jpg",
  preview: {
    type: "cover",
    tagline: "Browser-based media capture and processing with FFMPEG",
    mockup: "browser",
  },
};
