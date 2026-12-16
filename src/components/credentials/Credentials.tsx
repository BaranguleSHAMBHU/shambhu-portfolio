"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

import {
  Cloud,
  Code2,
  Database,
  Cpu,
  Shield,
  Network,
  Server,
  HardDrive,
  Award,
  GraduationCap,
  Search,
  ArrowUpRight,
  Zap,
  BookOpen,
} from "lucide-react";

type CredentialType = "Virtual Internship" | "Course" | "Training Badge";

type Credential = {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  type: CredentialType;
  domain: string;
  color: string;
  icon: typeof Cloud;
  description?: string;
};

/* =========================================
   FEATURED VIRTUAL INTERNSHIPS
========================================= */

const internships: Credential[] = [
  {
    id: "cloud-ai",
    title: "AI-Powered Cloud Engineer",
    issuer: "AWS",
    date: "March 2025",
    type: "Virtual Internship",
    domain: "Cloud & AI",
    color: "#f59e0b",
    icon: Cloud,
    description:
      "Exploring cloud engineering and artificial intelligence in modern cloud-based systems.",
  },
  {
    id: "aws-cloud",
    title: "Cloud Virtual Internship",
    issuer: "AWS Academy",
    date: "January 2026",
    type: "Virtual Internship",
    domain: "Cloud Computing",
    color: "#38bdf8",
    icon: Cloud,
    description:
      "Developing foundational knowledge of cloud infrastructure, computing services and cloud-based applications.",
  },
  {
    id: "java-fullstack",
    title: "Java Full Stack",
    issuer: "",
    type: "Virtual Internship",
    domain: "Software Development",
    color: "#a78bfa",
    icon: Code2,
    description:
      "Exploring Java-based software development, frontend technologies and backend application workflows.",
  },
];

/* =========================================
   ADDITIONAL COURSES
========================================= */

const courses: Credential[] = [
  {
    id: "cloud-essentials",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    type: "Course",
    domain: "Cloud Computing",
    color: "#f59e0b",
    icon: Cloud,
  },
  {
    id: "clf-c02",
    title: "AWS Cloud Practitioner CLF-C02 Preparation",
    issuer: "Udemy · Stephane Maarek",
    date: "February 20, 2026",
    type: "Course",
    domain: "Cloud Computing",
    color: "#f59e0b",
    icon: BookOpen,
    description:
      "Completed 14.5 hours of AWS Cloud Practitioner exam preparation training.",
  },
  {
    id: "infosys-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Infosys",
    type: "Course",
    domain: "Cybersecurity",
    color: "#38bdf8",
    icon: Shield,
  },
  {
    id: "java-intro",
    title: "Introduction to Java Programming",
    issuer: "",
    type: "Course",
    domain: "Programming",
    color: "#fb923c",
    icon: Code2,
  },
  {
    id: "python-intro",
    title: "Introduction to Python Programming",
    issuer: "",
    type: "Course",
    domain: "Programming",
    color: "#facc15",
    icon: Code2,
  },
  {
    id: "cybersecurity-intro",
    title: "Introduction to Cybersecurity",
    issuer: "",
    type: "Course",
    domain: "Cybersecurity",
    color: "#2dd4bf",
    icon: Shield,
  },
];

/* =========================================
   AWS EDUCATE TRAINING BADGES
========================================= */

const awsBadges: Credential[] = [
  {
    id: "aws-cloud-ops",
    title: "Getting Started with Cloud Ops",
    issuer: "AWS Educate",
    date: "January 29, 2026",
    type: "Training Badge",
    domain: "Cloud Operations",
    color: "#f59e0b",
    icon: Cloud,
  },
  {
    id: "aws-compute",
    title: "Getting Started with Compute",
    issuer: "AWS Educate",
    date: "January 29, 2026",
    type: "Training Badge",
    domain: "Cloud Computing",
    color: "#38bdf8",
    icon: Cpu,
  },
  {
    id: "aws-databases",
    title: "Getting Started with Databases",
    issuer: "AWS Educate",
    date: "January 29, 2026",
    type: "Training Badge",
    domain: "Databases",
    color: "#60a5fa",
    icon: Database,
  },
  {
    id: "aws-networking",
    title: "Getting Started with Networking",
    issuer: "AWS Educate",
    date: "January 29, 2026",
    type: "Training Badge",
    domain: "Networking",
    color: "#a78bfa",
    icon: Network,
  },
  {
    id: "aws-security",
    title: "Getting Started with Security",
    issuer: "AWS Educate",
    date: "January 30, 2026",
    type: "Training Badge",
    domain: "Cloud Security",
    color: "#4ade80",
    icon: Shield,
  },
  {
    id: "aws-serverless",
    title: "Getting Started with Serverless",
    issuer: "AWS Educate",
    date: "February 10, 2026",
    type: "Training Badge",
    domain: "Serverless Computing",
    color: "#fb923c",
    icon: Zap,
  },
  {
    id: "aws-storage",
    title: "Getting Started with Storage",
    issuer: "AWS Educate",
    date: "January 29, 2026",
    type: "Training Badge",
    domain: "Cloud Storage",
    color: "#2dd4bf",
    icon: HardDrive,
  },
  {
    id: "aws-cloud-101",
    title: "Introduction to Cloud 101",
    issuer: "AWS Educate",
    date: "January 29, 2026",
    type: "Training Badge",
    domain: "Cloud Fundamentals",
    color: "#facc15",
    icon: Server,
  },
  {
    id: "aws-ml",
    title: "Machine Learning Foundations",
    issuer: "AWS Educate",
    date: "February 19, 2026",
    type: "Training Badge",
    domain: "Machine Learning",
    color: "#f472b6",
    icon: Cpu,
  },
];

const allCredentials = [...internships, ...courses, ...awsBadges];

const filters = [
  "All",
  "Virtual Internships",
  "Courses",
  "AWS Badges",
] as const;

type Filter = (typeof filters)[number];

/* =========================================
   REUSABLE CREDENTIAL CARD
========================================= */

function CredentialCard({
  credential,
  featured = false,
}: {
  credential: Credential;
  featured?: boolean;
}) {
  const Icon = credential.icon;

  return (
    <article
      className={`credential-card ${featured ? "credential-featured" : ""}`}
      style={
        {
          "--credential-color": credential.color,
        } as CSSProperties
      }
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();

        event.currentTarget.style.setProperty(
          "--credential-x",
          `${event.clientX - rect.left}px`,
        );

        event.currentTarget.style.setProperty(
          "--credential-y",
          `${event.clientY - rect.top}px`,
        );
      }}
    >
      <div className="credential-header">
        <div className="credential-icon">
          <Icon size={26} strokeWidth={1.7} />
        </div>

        <span className="credential-type">{credential.type}</span>
      </div>

      <div className="credential-main">
        <h3>{credential.title}</h3>

        {credential.issuer && (
          <p className="credential-issuer">{credential.issuer}</p>
        )}

        {credential.description && (
          <p className="credential-description">{credential.description}</p>
        )}
      </div>

      <div className="credential-domain">{credential.domain}</div>

      <div className="credential-meta">
        <div>
          <span className="credential-status-dot" />
          <span>Completed</span>
        </div>

        {credential.date && <span>{credential.date}</span>}
      </div>
    </article>
  );
}

/* =========================================
   MAIN CREDENTIALS SECTION
========================================= */

export default function Credentials() {
  const [filter, setFilter] = useState<Filter>("All");

  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = allCredentials.filter((credential) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Virtual Internships" &&
        credential.type === "Virtual Internship") ||
      (filter === "Courses" && credential.type === "Course") ||
      (filter === "AWS Badges" && credential.type === "Training Badge");

    const searchableText = [
      credential.title,
      credential.issuer,
      credential.type,
      credential.domain,
      credential.description ?? "",
    ]
      .join(" ")
      .toLowerCase();

    return matchesFilter && searchableText.includes(normalizedQuery);
  });

  const visibleInternships = filtered.filter(
    (item) => item.type === "Virtual Internship",
  );

  const visibleCourses = filtered.filter((item) => item.type === "Course");

  const visibleBadges = filtered.filter(
    (item) => item.type === "Training Badge",
  );

  function resetFilters() {
    setFilter("All");
    setQuery("");
  }

  return (
    <section
      id="credentials"
      className="credentials-section"
      aria-labelledby="credentials-heading"
    >
      {/* Section heading */}

      <div className="section-kicker">
        <span>07</span> / PROFESSIONAL CREDENTIALS
      </div>

      <h2 id="credentials-heading" className="section-title">
        Always
        <br />
        <span>evolving.</span>
      </h2>

      <p className="section-description">
        Learning never stops. From cloud computing and infrastructure to
        software development and artificial intelligence, every experience adds
        another layer to the engineer I am becoming.
      </p>

      {/* Credential statistics */}

      <div className="credentials-statistics">
        <div className="credential-stat">
          <Award size={24} />
          <strong className="metric-number">
            <AnimatedCounter value={allCredentials.length} duration={1500} />
          </strong>
          <span>CREDENTIAL ENTRIES</span>
        </div>

        <div className="credential-stat">
          <GraduationCap size={24} />
          <strong className="metric-number">
            <AnimatedCounter value={internships.length} duration={1500} />
          </strong>
          <span>VIRTUAL INTERNSHIPS</span>
        </div>

        <div className="credential-stat">
          <Cloud size={24} />
          <strong className="metric-number">
            <AnimatedCounter value={awsBadges.length} duration={1500} />
          </strong>
          <span>AWS EDUCATE BADGES</span>
        </div>

        <div className="credential-stat">
          <BookOpen size={24} />
          <strong className="metric-number">
            <AnimatedCounter value={courses.length} duration={1500} />
          </strong>
          <span>ADDITIONAL COURSES</span>
        </div>
      </div>

      {/* Search and filters */}

      <div className="credentials-toolbar">
        <div className="credentials-search">
          <Search size={18} />

          <input
            type="search"
            aria-label="Search credentials"
            placeholder="Search credentials or technologies..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="credentials-filters" aria-label="Filter credentials">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              className={`credential-filter ${filter === item ? "active" : ""}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="credentials-results" aria-live="polite">
        <span>
          SHOWING {filtered.length} OF {allCredentials.length} CREDENTIALS
        </span>

        {(filter !== "All" || query !== "") && (
          <button type="button" onClick={resetFilters}>
            Reset filters
          </button>
        )}
      </div>

      {/* Featured internships */}

      {visibleInternships.length > 0 && (
        <div className="credentials-group">
          <div className="credentials-group-heading">
            <div>
              <span>01 / PRACTICAL LEARNING</span>
              <h3>Featured internships.</h3>
            </div>

            <GraduationCap size={26} />
          </div>

          <div className="credentials-grid">
            {visibleInternships.map((credential) => (
              <CredentialCard
                key={credential.id}
                credential={credential}
                featured
              />
            ))}
          </div>
        </div>
      )}

      {/* Additional courses */}

      {visibleCourses.length > 0 && (
        <div className="credentials-group">
          <div className="credentials-group-heading">
            <div>
              <span>02 / TECHNICAL FOUNDATIONS</span>
              <h3>Courses & training.</h3>
            </div>

            <BookOpen size={26} />
          </div>

          <div className="credentials-grid">
            {visibleCourses.map((credential) => (
              <CredentialCard key={credential.id} credential={credential} />
            ))}
          </div>
        </div>
      )}

      {/* AWS Educate badge collection */}

      {visibleBadges.length > 0 && (
        <div className="credentials-group">
          <div className="credentials-group-heading">
            <div>
              <span>03 / CLOUD LEARNING ECOSYSTEM</span>
              <h3>AWS Educate collection.</h3>
            </div>

            <Cloud size={26} />
          </div>

          <div className="aws-credentials-banner">
            <div className="aws-credentials-icon">
              <Cloud size={34} />
            </div>

            <div>
              <span>AWS EDUCATE</span>

              <h4>Building a foundation in cloud engineering.</h4>

              <p>
                Training badges covering cloud infrastructure, computing,
                networking, security, storage, serverless systems and machine
                learning.
              </p>
            </div>

            <strong>
              <AnimatedCounter value={awsBadges.length} duration={1800} />
            </strong>
          </div>

          <div className="aws-badges-grid">
            {visibleBadges.map((credential) => {
              const Icon = credential.icon;

              return (
                <article
                  key={credential.id}
                  className="aws-badge-card"
                  style={
                    {
                      "--credential-color": credential.color,
                    } as CSSProperties
                  }
                >
                  <div className="aws-badge-symbol">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                  <div className="aws-badge-info">
                    <span>TRAINING BADGE</span>

                    <h4>{credential.title}</h4>

                    <p>{credential.issuer}</p>

                    <small>{credential.date}</small>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty search state */}

      {filtered.length === 0 && (
        <div className="credentials-empty">
          <Search size={35} />

          <h3>No matching credentials.</h3>

          <p>Try searching for cloud, AWS, Java, security or Python.</p>

          <button type="button" onClick={resetFilters}>
            Clear search
          </button>
        </div>
      )}

      {/* Footer */}

      <div className="credentials-footer">
        <span>CONTINUOUS LEARNING / NO FINISH LINE</span>

        <a
          href="https://www.linkedin.com/in/shambhu7171/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore my professional profile
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
