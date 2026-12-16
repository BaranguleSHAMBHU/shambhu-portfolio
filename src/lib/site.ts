import { profile } from "./profile-data";

export const siteTitle = "Shambhu Barangule — Software Engineer";
export const siteDescription = "Computer Engineering Honors student exploring backend engineering, cloud computing, database systems and applied research. Projects, experience and contact information.";

export function getSiteUrl(): URL | undefined {
  const configured = process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");
  if (!configured) return undefined;
  try {
    const url = new URL(configured);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    return new URL(url.origin);
  } catch { return undefined; }
}

export const isPreview = process.env.VERCEL_ENV === "preview";

export function personSchema() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    description: profile.tagline,
    ...(url ? { url: url.href, image: new URL(profile.portrait, url).href } : {}),
    sameAs: [profile.github, profile.linkedin, profile.leetcode],
  };
}
