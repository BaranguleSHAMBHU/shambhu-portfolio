import Link from "next/link";
import { GitBranch, ArrowUpRight } from "lucide-react";

import { profile, socialLinks } from "@/lib/profile-data";
import VisitorCounter from "@/components/analytics/VisitorCounter";

export default function SiteFooter() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer-main">
        <div className="portfolio-footer-brand">
          <a href="#home" className="footer-monogram">
            SB<span>.</span>
          </a>

          <p>{profile.tagline}</p>

          <span>Built with curiosity, precision and purpose.</span>
        </div>

        <div className="portfolio-footer-links">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.name}
              <ArrowUpRight size={13} />
            </a>
          ))}

          <Link prefetch={false} href="/recruiter">
            Recruiter view
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Persistent website visitor counter */}

      <VisitorCounter />

      <div className="portfolio-footer-bottom">
        <span>© 2026 Shambhu Barangule</span>

        <div>
          <GitBranch size={15} />
          DESIGNED & ENGINEERED FROM SCRATCH
        </div>

        <span className="footer-system-status">
          <i />
          AVAILABLE FOR OPPORTUNITIES
        </span>
      </div>
    </footer>
  );
}
