import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/data";

/** Lets phones "Add to Home Screen" and open the site like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} · XMUM canteens`,
    short_name: SITE_NAME,
    description: "Canteen menus, prices and ratings for XMUM students and staff.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#f97316",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
