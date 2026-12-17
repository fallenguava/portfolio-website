import type { Project } from "@/types/portfolio";

export const nw3dMachines: Project = {
  id: "nw-3d-machines",
  title: "NW 3D Machine Viewer",
  shortDescription:
    "Interactive 3D viewer for a 500 L vacuum emulsifying mixer, generated entirely in code from the factory DXF drawing, with X-ray, exploded view and a cinematic tour.",
  longDescription:
    "A sales and training tool that lets customers explore an industrial mixer in the browser instead of reading a spec sheet.\n\nHow it works:\n• Every dimension is taken from the factory drawing (DXF) into one spec file; change a number and the model follows\n• The whole machine (tank, lid, agitator, frame, platform and more) is built procedurally with three.js\n• 30 parts, each with names, descriptions and specs in Indonesian and English\n\nInteractions:\n✓ Click any part to isolate it and see its details\n✓ X-ray mode, exploded view of all 30 modules, hydraulic lid lift and tilting discharge\n✓ Run mode animates the agitator, counter-rotating paddles, homogenizer and dispersers; steam heating makes the jacket glow\n✓ URL presets for demos and screenshots\n\nCinematic tour:\n✓ A 60-second scripted tour plays live in the browser\n✓ Rendered to a 1080p 60 fps video frame-by-frame in headless Chrome, with a soundtrack generated from the same script",
  category: "Web Dev",
  techStack: ["three.js", "TypeScript", "Vite", "Python", "Headless Chrome"],
  image: "/images/projects/nw-3d-machines.jpg",
  video: "/videos/projects/nw-3d-machines.mp4",
  // Screenshots taken from the app running locally (no public deployment).
  gallery: [
    {
      src: "/images/projects/nw-3d-machines-explode.jpg",
      alt: "Exploded view of all 30 modules",
    },
    {
      src: "/images/projects/nw-3d-machines-xray.jpg",
      alt: "X-ray mode with steam heating",
    },
    {
      src: "/images/projects/nw-3d-machines-tilt.jpg",
      alt: "Lid lifted and vessel tilted while running",
    },
  ],
  featured: true,
};
