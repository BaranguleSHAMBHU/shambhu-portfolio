"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import Link from "next/link";

import {
  ArrowUpRight,
  Mail,
  Copy,
  Check,
  Download,
  FileText,
  Globe,
  Briefcase,
} from "lucide-react";

import { profile, socialLinks } from "@/lib/profile-data";

export default function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copyEmail() {
    if (timer.current) clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    timer.current = setTimeout(() => {
      setCopyStatus("idle");
    }, 2500);
  }

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="contact-orbit-decoration" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="section-kicker">
        <span>10</span> / LET&apos;S CONNECT
      </div>

      <div className="contact-availability">
        <span className="contact-status-dot" />
        OPEN TO GLOBAL OPPORTUNITIES
      </div>

      <h2 id="contact-heading" className="section-title contact-heading">
        Let&apos;s build
        <br />
        <span>something extraordinary.</span>
      </h2>

      <p className="section-description">
        Have an interesting engineering problem, a research opportunity or a
        project worth building? I would love to hear about it.
      </p>

      {/* Main contact card */}

      <div className="contact-main-card">
        <div className="contact-main-content">
          <div className="contact-email-icon">
            <Mail size={30} strokeWidth={1.5} />
          </div>

          <p className="contact-label">HAVE SOMETHING IN MIND?</p>

          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <p className="contact-muted">
            Open to software engineering roles, cloud computing opportunities
            and meaningful collaborations.
          </p>
        </div>

        <div className="contact-actions">
          <a
            className="contact-primary-button"
            href={`mailto:${profile.email}`}
          >
            Send me an email
            <ArrowUpRight size={19} />
          </a>

          <button
            type="button"
            className="contact-secondary-button"
            onClick={copyEmail}
          >
            {copyStatus === "copied" ? <Check size={17} /> : <Copy size={17} />}

            {copyStatus === "copied" ? "Email copied!" : "Copy email"}
          </button>

          <span className="contact-copy-status" role="status">
            {copyStatus === "copied"
              ? "Email copied to clipboard."
              : copyStatus === "failed"
                ? "Unable to copy. Select the email address manually."
                : ""}
          </span>
        </div>
      </div>

      {/* Social media cards */}

      <div className="contact-social-grid">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-card"
            style={
              {
                "--social-color": social.color,
              } as CSSProperties
            }
          >
            <div className="contact-social-top">
              <div className="contact-social-symbol" aria-hidden="true">
                {social.name === "GitHub" && (
                  <FaGithub size={28} color="#f0f0f0" />
                )}

                {social.name === "LinkedIn" && (
                  <FaLinkedin size={28} color="#0A66C2" />
                )}

                {social.name === "LeetCode" && (
                  <SiLeetcode size={28} color="#FFA116" />
                )}
              </div>

              <ArrowUpRight size={19} />
            </div>

            <h3>{social.name}</h3>

            <p className="contact-username">@{social.username}</p>

            <p>{social.description}</p>
          </a>
        ))}
      </div>

      {/* Resume and recruiter mode */}

      <div className="contact-resource-grid">
        <article className="contact-resource">
          <div className="contact-resource-icon">
            <FileText size={25} />
          </div>

          <p className="contact-label">01 / PROFESSIONAL DOCUMENT</p>

          <h3>My resume.</h3>

          <p>
            A concise overview of my education, technical skills, professional
            experience and engineering projects.
          </p>

          <div className="contact-resource-actions">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer">
              View PDF
              <ArrowUpRight size={16} />
            </a>

            <a href={profile.resume} download="Shambhu_Barangule_Resume.pdf">
              <Download size={16} />
              Download
            </a>
          </div>
        </article>

        <article className="contact-resource">
          <div className="contact-resource-icon">
            <Briefcase size={25} />
          </div>

          <p className="contact-label">02 / RECRUITER EXPERIENCE</p>

          <h3>Short on time?</h3>

          <p>
            Explore a streamlined version of my portfolio with essential
            professional information and no heavy 3D animations.
          </p>

          <div className="contact-resource-actions">
            <Link prefetch={false} href="/recruiter">
              Enter recruiter view
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </article>
      </div>

      {/* Availability */}

      <div className="contact-global">
        <Globe size={24} />

        <div>
          <strong>Based in {profile.location}</strong>
          <p>Open to opportunities worldwide.</p>
        </div>
      </div>

      <div className="contact-opportunity-tags">
        {profile.opportunities.map((opportunity) => (
          <span key={opportunity}>{opportunity}</span>
        ))}
      </div>
    </section>
  );
}
