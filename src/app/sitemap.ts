import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl() ?? "http://localhost:3000";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-04-01T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
