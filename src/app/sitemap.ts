import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

