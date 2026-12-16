import type { Metadata } from "next";
import "lenis/dist/lenis.css";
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

export const metadata: Metadata = {
  title: "Shambhu Barangule — Software Engineer",

  description:
    "Portfolio of Shambhu Barangule. Exploring software engineering, backend systems, cloud computing and database engineering.",

  keywords: [
    "Shambhu Barangule",
    "Software Engineer",
    "Java Developer",
    "Spring Boot",
    "Backend Developer",
    "Cloud Computing",
    "DBVerse",
    "Portfolio",
  ],

  authors: [
    {
      name: "Shambhu Barangule",
    },
  ],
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
