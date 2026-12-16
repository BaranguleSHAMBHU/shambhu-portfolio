import type { Metadata } from "next";
import { getSiteUrl, isPreview, siteTitle, siteDescription } from "@/lib/site";
import "./globals.css";
import "../components/projects/ProjectShowcase.css";
import "../components/skills/SkillsUniverse.css";
import "../components/profile/ProfessionalProfile.css";
import "../components/research/ResearchArchive.css";
import "../components/credentials/Credentials.css";
import "../components/dashboard/DeveloperDashboard.css";
import "../components/interactive/InteractiveLab.css";
import "../components/contact/ContactSection.css";
import "../components/navigation/Navigation.css";
import "../components/analytics/VisitorCounter.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  robots: { index: !isPreview, follow: !isPreview },
  authors: [{ name: "Shambhu Barangule" }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    ...(siteUrl ? { images: [{ url: "/images/social-preview.png", width: 1200, height: 630, alt: "Shambhu Barangule — software engineering portfolio" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    ...(siteUrl ? { images: ["/images/social-preview.png"] } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
