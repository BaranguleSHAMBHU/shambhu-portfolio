import type { MetadataRoute } from "next";
import { getSiteUrl, isPreview } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ...(base ? { sitemap: new URL("/sitemap.xml", base).href } : {}),
  };
}
