import type { MetadataRoute } from "next";

/** Web App Manifest – umožní pridať aplikáciu na plochu telefónu (Android aj iPhone). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Po známosti",
    short_name: "Po známosti",
    description: "Nájdi overených remeselníkov a služby cez ľudí, ktorých poznáš.",
    lang: "sk",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f3f4f8",
    theme_color: "#ffffff",
    categories: ["lifestyle", "social", "business"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Hľadať", url: "/hladat", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Moja sieť", url: "/siet", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
