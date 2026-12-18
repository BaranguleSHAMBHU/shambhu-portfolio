import type { Metadata } from "next";
import { getSiteUrl, personSchema } from "@/lib/site";
import Link from "next/link";
import { profile } from "@/lib/profile-data";
import InteractiveLab from "@/components/interactive/InteractiveLab";
import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  Database,
  Cloud,
  Cpu,
} from "lucide-react";
import DesktopExperience from "@/components/animations/DesktopExperience";
import HeroUniverse from "@/components/three/HeroUniverse";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import SkillsUniverse from "@/components/skills/SkillsUniverse";
import ProfessionalProfile from "@/components/profile/ProfessionalProfile";
import ResearchArchive from "@/components/research/ResearchArchive";
import Credentials from "@/components/credentials/Credentials";
import DeveloperDashboard from "@/components/dashboard/DeveloperDashboard";
import ContactSection from "@/components/contact/ContactSection";
import SiteFooter from "@/components/contact/SiteFooter";
import SiteNavigation from "@/components/navigation/SiteNavigation";
import NavigationTools from "@/components/navigation/NavigationTools";

export const metadata: Metadata = {
  ...(getSiteUrl() ? { alternates: { canonical: "/" } } : {}),
};

const projects = [
  {
    number: "01",
    title: "DBVerse",
    repo: "DBVerse",
    category: "DATABASE ENGINEERING",
    description:
      "Git-inspired version control and collaboration for relational databases.",
    tech: ["PostgreSQL", "Node.js", "Docker"],
    icon: Database,
  },
  {
    number: "02",
    title: "CloudCart",
    repo: "CloudCart",
    category: "BACKEND ENGINEERING",
    description:
      "An event-driven e-commerce platform built around scalable backend services.",
    tech: ["Spring Boot", "Kafka", "Redis"],
    icon: Cloud,
  },
  {
    number: "03",
    title: "Donorly",
    repo: "Donorly",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A digital platform connecting blood donors and organizations.",
    tech: ["React", "Node.js", "MongoDB"],
    icon: Code2,
  },
  {
    number: "04",
    title: "Retinal AI",
    repo: "Retinal-AI",
    category: "ARTIFICIAL INTELLIGENCE",
    description: "An AI-powered retinal image analysis application.",
    tech: ["Python", "FastAPI", "DenseNet"],
    icon: Cpu,
  },
];

export default function Home() {
  return (
    <div className="portfolio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <DesktopExperience />
      <NavigationTools />
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          SB<span>.</span>
        </a>

        <SiteNavigation />

        <a href="#work" className="nav-cta">
          Explore <ArrowUpRight size={15} />
        </a>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="home" className="hero">
          <div className="hero-grid" />
          <div className="hero-glow" />

          <div className="universe" aria-hidden="true">
            <HeroUniverse />

            <div className="universe-label">FIG 01 — DIGITAL UNIVERSE</div>
          </div>

          <div className="hero-content">
            <div className="availability hero-reveal">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="eyebrow hero-reveal">HELLO WORLD, I&apos;M</p>

            <h1 className="hero-name hero-reveal">
              Shambhu
              <br />
              <span>Barangule.</span>
            </h1>

            <h2 className="hero-role hero-reveal">
              Software Engineer
              <span> / </span>
              Problem Solver
            </h2>

            <p className="hero-description hero-reveal">
              I build software that goes beyond the interface — exploring
              scalable systems, cloud infrastructure, database engineering and
              meaningful digital experiences.
            </p>

            <div className="hero-actions hero-reveal">
              <a href="#work" className="primary-button">
                Explore my work
                <ArrowUpRight size={19} />
              </a>

              <a href="#about" className="secondary-button">
                About me
              </a>
            </div>
            <div className="hero-quick-links">
              <Link href="/recruiter" prefetch={false}>Recruiter view <ArrowUpRight size={14} /></Link>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">View resume <ArrowUpRight size={14} /></a>
            </div>
          </div>

          <div className="hero-footer">
            <span>BASED IN INDIA · OPEN TO THE WORLD</span>

            <a href="#work" className="scroll-link">
              SCROLL TO EXPLORE
              <ArrowDown size={16} />
            </a>

            <span>EST. 2027 — ENGINEERING</span>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="work" className="work-section">
          <div className="section-kicker">
            <span>01</span> / SELECTED WORK
          </div>

          <h2 className="section-title">
            Ideas into
            <br />
            <span>engineering.</span>
          </h2>

          <p className="section-description">
            A collection of systems, experiments and applications I&apos;ve
            built.
          </p>

          <div className="project-viewport">
            <div className="project-grid">
              {projects.map((project) => {
                const Icon = project.icon;

                return (
                  <article key={project.title} className="project-card">
                    <div className="project-top">
                      <div className="project-icon">
                        <Icon size={28} />
                      </div>

                      <span>{project.number} / 04</span>
                    </div>

                    <p className="project-category">{project.category}</p>

                    <h3>{project.title}</h3>

                    <p className="project-description">{project.description}</p>

                    <div className="tech-tags">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <a className="featured-source" href={`${profile.github}/${project.repo}`} target="_blank" rel="noopener noreferrer">
                      Source code <ArrowUpRight size={14} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Engineering Lab */}
        <ProjectShowcase />
        {/* About */}
        <section id="about" className="about-section">
          <div className="section-kicker">
            <span>02</span> / BEHIND THE CODE
          </div>

          <h2 className="section-title">
            More than
            <br />
            <span>just code.</span>
          </h2>

          <p className="section-description">
            Computer Engineering student, backend enthusiast and curious
            builder. Passionate about understanding how software works beneath
            the surface.
          </p>

          <div className="stats-grid">
            <div>
              <strong>9.31</strong>
              <span>ENGINEERING CGPA</span>
            </div>

            <div>
              <strong>89.07%</strong>
              <span>DIPLOMA SCORE</span>
            </div>

            <div>
              <strong>2027</strong>
              <span>GRADUATION BATCH</span>
            </div>
          </div>
        </section>

        {/* Interactive 3D Skills Universe */}
        <SkillsUniverse />
        <ProfessionalProfile />
        {/* Research Laboratory & Project Archive */}
        <ResearchArchive />
        {/* Professional Credentials */}
        <Credentials />
        {/* Live Developer Command Center */}
        <DeveloperDashboard />
        {/* Developer Terminal & Interactive Experiences */}
        <InteractiveLab />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
