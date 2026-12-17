import type { Certificate } from "@/types/portfolio";

export const certificates: Certificate[] = [
  {
    id: "golang",
    badge: "Verified achievement",
    title: "Go Programming Language Certificate",
    description:
      "This certificate reflects my hands-on progress with Go, from core language fundamentals to writing cleaner, more reliable backend solutions.",
    tags: [
      { label: "Backend fundamentals", icon: "BookOpen" },
      { label: "Practical learning", icon: "Sparkles" },
    ],
    image: {
      src: "/images/certificates/golang-certificate.jpg",
      alt: "Go Programming Language certificate",
      width: 1200,
      height: 800,
    },
  },
];
