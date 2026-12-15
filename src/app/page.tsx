"use client";

import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import InteractiveLab from "@/components/interactive/InteractiveLab";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  ArrowDown,
  GitBranch,
  Code2,
  Database,
  Cloud,
  Cpu,
} from "lucide-react";
import MotionEngine from "@/components/animations/MotionEngine";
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

gsap.registerPlugin(useGSAP);

const ParticleUniverse = dynamic(
  () => import("@/components/three/ParticleUniverse"),
  {
    ssr: false,
    loading: () => <div className="universe-fallback" />,
  },
);

const projects = [
  {
    number: "01",
    title: "DBVerse",
    category: "DATABASE ENGINEERING",
    description:
      "Git-inspired version control and collaboration for relational databases.",
    tech: ["PostgreSQL", "Node.js", "Docker"],
    icon: Database,
  },
  {
    number: "02",
    title: "CloudCart",
    category: "BACKEND ENGINEERING",
    description:
      "An event-driven e-commerce platform built around scalable backend services.",
    tech: ["Spring Boot", "Kafka", "Redis"],
    icon: Cloud,
  },
  {
    number: "03",
    title: "Donorly",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A digital platform connecting blood donors and organizations.",
    tech: ["React", "Node.js", "MongoDB"],
    icon: Code2,
  },
  {
    number: "04",
    title: "Retinal AI",
    category: "ARTIFICIAL INTELLIGENCE",
    description: "An AI-powered retinal image analysis application.",
    tech: ["Python", "FastAPI", "DenseNet"],
    icon: Cpu,
  },
];

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setReducedMotion(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const progress = { value: 0 };
        const timeline = gsap.timeline();

        timeline.to(progress, {
          value: 100,
          duration: 1.2,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter.current) {
              counter.current.textContent = String(
                Math.floor(progress.value),
              ).padStart(2, "0");
            }
          },
        });

        timeline.to(
          ".loader-progress",
          {
            width: "100%",
            duration: 1.2,
            ease: "power2.inOut",
          },
          0,
        );

        timeline.to(".loader", {
          yPercent: -100,
          duration: 0.75,
          ease: "power4.inOut",
        });

        timeline.from(
          ".hero-reveal",
          {
            y: 45,
            opacity: 0,
            duration: 0.9,
            stagger: 0.13,
            ease: "power3.out",
          },
          "-=0.35",
        );

        timeline.from(
          ".universe",
          {
            opacity: 0,
            scale: 0.85,
            duration: 1.5,
            ease: "power2.out",
          },
          "-=0.8",
        );

        timeline.from(
          ".navbar",
          {
            y: -30,
            opacity: 0,
            duration: 0.6,
          },
          "-=1.3",
        );
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <div ref={container} className="portfolio">
      <MotionEngine />
      <NavigationTools />
      {/* Cinematic Loader */}
      <div className="loader" aria-hidden="true">
        <div className="loader-logo">SB.</div>

        <div className="loader-bottom">
          <span>INITIALIZING EXPERIENCE</span>

          <div className="loader-number">
            <span ref={counter}>00</span>%
          </div>

          <div className="loader-track">
            <div className="loader-progress" />
          </div>
        </div>
      </div>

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

      <main>
        {/* Hero */}
        <section id="home" className="hero">
          <div className="hero-grid" />
          <div className="hero-glow" />

          <div className="universe" aria-hidden="true">
            {reducedMotion ? (
              <div className="universe-fallback" />
            ) : (
              <ParticleUniverse />
            )}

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

        {/* Interactive Technology Universe */}
        <ProfessionalProfile />
        {/* Research Laboratory & Project Archive */}
        <ResearchArchive />
        {/* Professional Credentials */}
        <Credentials />
        {/* Live Developer Command Center */}
        <DeveloperDashboard />
        {/* Developer Terminal & Interactive Experiences */}
        <InteractiveLab />
      </main>

      <footer className="footer">
        <span>© 2026 Shambhu Barangule</span>

        <span className="footer-credit">
          <GitBranch size={16} />
          DESIGNED & ENGINEERED FROM SCRATCH
        </span>
      </footer>
    </div>
  );
}
