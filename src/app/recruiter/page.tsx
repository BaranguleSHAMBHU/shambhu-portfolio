import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";
import Link from "next/link";
import Image from "next/image";

import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react";

import { profile, socialLinks } from "@/lib/profile-data";

import "./Recruiter.css";
import VisitorCounter from "@/components/analytics/VisitorCounter";

export const metadata: Metadata = {
  title: "Recruiter Profile | Shambhu Barangule",
  ...(getSiteUrl() ? { alternates: { canonical: "/recruiter" } } : {}),
  description:
    "Professional software engineering profile, technical skills, projects, research and experience.",
};

const skills = [
  "Java",
  "Spring Boot",
  "REST APIs",
  "JDBC",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Apache Kafka",
  "Redis",
  "React",
  "Node.js",
  "TypeScript",
  "Python",
  "Git",
  "Data Structures & Algorithms",
];

const projects = [
  {
    name: "DBVerse",
    description:
      "Git-inspired version control and collaborative workflows for relational databases. Final-year research project under active development.",
    tech: "PostgreSQL · Node.js · React · Docker",
    repo: "DBVerse",
  },
  {
    name: "CloudCart",
    description:
      "Event-driven e-commerce backend exploring asynchronous order processing, caching and distributed system architecture.",
    tech: "Java · Spring Boot · Kafka · Redis · PostgreSQL",
    repo: "CloudCart",
  },
  {
    name: "Donorly",
    description:
      "Full-stack blood donation platform connecting donors and organizations through organized donation opportunities.",
    tech: "React · Node.js · Express · MongoDB",
    repo: "Donorly",
  },
  {
    name: "Retinal AI",
    description:
      "Application integrating a deep learning model with a Python backend and mobile interface for retinal image analysis.",
    tech: "Python · FastAPI · DenseNet169 · React Native",
    repo: "Retinal-AI",
  },
];

const achievements = [
  "Second Place — CodeZila Hackathon, VIT Pune",
  "Best Team Award — CodeVerse 24-Hour Hackathon",
  "International Finalist — IEEE YESIST12 Maker Fair",
  "First Runner-Up — IEEE Field2Frame, Pune Region",
  "Top 1000 Globally — IEEEXtreme 19.0",
];

const leadership = [
  "IEEE Computer Society — Cloud Domain Coordinator",
  "IEEE Student Branch — MMIT",
  "TechnoSci 2026 — National-Level Competition Organizer",
  "IEEE AI Conclave — Panelist",
  "ASCODE — Core Committee Member",
  "SDLC Workshop Instructor",
];

export default function RecruiterPage() {
  return (
    <main className="recruiter-page">
      <div className="recruiter-container">
        <header className="recruiter-header">
          <Link href="/" className="recruiter-back">
            <ArrowLeft size={17} />
            Full portfolio
          </Link>

          <span>SB. / RECRUITER VIEW</span>
        </header>

        {/* Professional introduction */}

        <section className="recruiter-identity">
          <div>
            <p className="recruiter-available">OPEN TO GLOBAL OPPORTUNITIES</p>

            <h1>{profile.name}</h1>

            <p className="recruiter-tagline">{profile.tagline}</p>

            <p className="recruiter-location">
              {profile.location} · Graduating {profile.graduation}
            </p>

            <p className="recruiter-introduction">
              Computer Engineering Honors student with practical software
              development and research experience. Interested in scalable
              backend applications, cloud infrastructure, database engineering
              and distributed systems.
            </p>

            <div className="recruiter-actions">
              <a
                className="recruiter-primary"
                href={profile.resume}
                download="Shambhu_Barangule_Resume.pdf"
              >
                <Download size={17} />
                Download resume
              </a>

              <a href={`mailto:${profile.email}`}>
                <Mail size={17} />
                Contact me
              </a>
            </div>
          </div>

          <div className="recruiter-portrait">
            <Image
              src={profile.portrait}
              alt="Professional portrait of Shambhu Barangule"
              width={1101}
              height={1428}
              sizes="180px"
            />
          </div>
        </section>

        {/* Key metrics */}

        <div className="recruiter-metrics">
          <div>
            <strong>{profile.cgpa}</strong>
            <span>Engineering CGPA</span>
          </div>

          <div>
            <strong>{profile.diplomaScore}</strong>
            <span>Diploma score</span>
          </div>

          <div>
            <strong>Top 1000</strong>
            <span>IEEEXtreme ranking</span>
          </div>
        </div>

        {/* Technical skills */}

        <section className="recruiter-section">
          <h2>Technical expertise</h2>

          <div className="recruiter-tags">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        {/* Professional experience */}

        <section className="recruiter-section">
          <h2>Experience & research</h2>

          <article className="recruiter-entry">
            <div className="recruiter-entry-header">
              <h3>Research Intern · IEEE IAMPro’26</h3>
              <span>Apr – Sep 2026</span>
            </div>

            <p className="recruiter-organization">
              IEEE Computer Society Bangalore Chapter
            </p>

            <p>
              Six-month internship and mentorship program focused on EEG
              preprocessing, cross-patient machine learning, few-shot
              personalization and explainable AI.
            </p>
          </article>

          <article className="recruiter-entry">
            <div className="recruiter-entry-header">
              <h3>Full Stack Developer Intern</h3>
              <span>Feb – Jul 2025</span>
            </div>

            <p className="recruiter-organization">
              Technoscripts Pvt. Ltd., Pune
            </p>

            <p>
              Worked with Java full-stack development, TypeScript, frontend
              build workflows, debugging and modular code organization.
            </p>
          </article>
        </section>

        {/* Projects */}

        <section className="recruiter-section">
          <h2>Selected engineering projects</h2>

          {projects.map((project) => (
            <article key={project.name} className="recruiter-entry">
              <div className="recruiter-entry-header">
                <h3>{project.name}</h3>

                <a
                  href={`${profile.github}/${project.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source code
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <p>{project.description}</p>

              <p className="recruiter-project-tech">{project.tech}</p>
            </article>
          ))}

          <Link href="/classic#archive" className="recruiter-text-link">
            Explore the complete project archive
            <ArrowUpRight size={15} />
          </Link>
        </section>

        {/* Education */}

        <section className="recruiter-section">
          <h2>Education</h2>

          <article className="recruiter-entry">
            <div className="recruiter-entry-header">
              <h3>B.E. Computer Engineering (Honors)</h3>
              <span>2024 – 2027</span>
            </div>

            <p>Marathwada Mitramandal&apos;s Institute of Technology, Pune</p>

            <p>CGPA: {profile.cgpa}</p>
          </article>

          <article className="recruiter-entry">
            <div className="recruiter-entry-header">
              <h3>Diploma in Computer Engineering</h3>
              <span>2021 – 2024</span>
            </div>

            <p>Government Polytechnic, Pune</p>
            <p>Score: {profile.diplomaScore}</p>
          </article>
        </section>

        {/* Awards */}

        <section className="recruiter-section">
          <h2>Achievements</h2>

          <ul className="recruiter-list">
            {achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </section>

        {/* Leadership */}

        <section className="recruiter-section">
          <h2>Leadership & community</h2>

          <ul className="recruiter-list">
            {leadership.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </section>

        {/* Credentials */}

        <section className="recruiter-section">
          <h2>Selected credentials</h2>

          <ul className="recruiter-list">
            <li>AI-Powered Cloud Engineer Virtual Internship</li>
            <li>AWS Academy Cloud Virtual Internship</li>
            <li>Java Full Stack Virtual Internship</li>
            <li>Nine AWS Educate training badges</li>
            <li>AWS Cloud Practitioner CLF-C02 preparation course</li>
          </ul>

          <Link href="/classic#credentials" className="recruiter-text-link">
            View all credentials
            <ArrowUpRight size={15} />
          </Link>
        </section>

        {/* Contact information */}

        <section className="recruiter-section">
          <h2>Contact & developer profiles</h2>

          <a className="recruiter-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <div className="recruiter-socials">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </section>
        <VisitorCounter />
        <footer className="recruiter-footer">
          <span>© 2026 Shambhu Barangule</span>

          <Link href="/">
            Explore the interactive portfolio
            <ArrowUpRight size={14} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
