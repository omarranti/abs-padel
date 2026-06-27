import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ABS Padel — the home of padel in Dubai",
    short_name: "ABS Padel",
    description: "Book a court, find a match at your level, climb the national ranking.",
    start_url: "/home",
    display: "standalone",
    background_color: "#0a0e12",
    theme_color: "#0a0e12",
    orientation: "portrait",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
