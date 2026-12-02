import type { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/config/seo";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.shutterunit.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/weddings", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/portraits", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/contact", changeFrequency: "yearly" as const, priority: 0.7 },
    ...SERVICE_PAGES.map((p) => ({
      path: p.href,
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
  ];

  return pages.map(({ path, ...entry }) => ({
    url: `${BASE_URL}${path || "/"}`,
    ...entry,
  }));
}
