import type { MetadataRoute } from "next";
import { getSiteUrl, isPreview } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  if (!base || isPreview) return [];
  return [
    { url: new URL("/", base).href, priority: 1 },
    { url: new URL("/recruiter", base).href, priority: 0.8 },
  ];
}
