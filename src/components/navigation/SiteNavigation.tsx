"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const mainLinks = [
  { label: "Home", id: "home" },
  { label: "Work", id: "work" },
  { label: "Skills", id: "skills" },
  { label: "Journey", id: "journey" },
  { label: "Research", id: "research" },
  { label: "Contact", id: "contact" },
];

const additionalLinks = [
  { label: "About", id: "about" },
  { label: "Project Archive", id: "archive" },
  { label: "Achievements", id: "achievements" },
  { label: "Credentials", id: "credentials" },
  { label: "Developer Dashboard", id: "dashboard" },
  { label: "ShambhuOS", id: "interactive" },
];

export default function SiteNavigation() {
  const desktopMenuRef = useRef<HTMLDetailsElement>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent | FocusEvent) {
      const target = event.target;

      if (!(target instanceof Node)) return;

      const menus = [desktopMenuRef.current, mobileMenuRef.current];

      menus.forEach((menu) => {
        if (menu?.open && !menu.contains(target)) {
          menu.open = false;
        }
      });
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      const menus = [desktopMenuRef.current, mobileMenuRef.current];

      menus.forEach((menu) => {
        if (menu?.open) {
          menu.open = false;
          menu.querySelector("summary")?.focus();
        }
      });
    }

    document.addEventListener("pointerdown", handleOutsideClick, true);

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("focusin", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick, true);

      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("focusin", handleOutsideClick);
    };
  }, []);

  function closeMenus() {
    if (desktopMenuRef.current) {
      desktopMenuRef.current.open = false;
    }

    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  }

  return (
    <div className="portfolio-navigation">
      {/* Desktop navigation */}

      <nav className="portfolio-desktop-nav" aria-label="Main navigation">
        {mainLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={closeMenus}>
            {link.label}
          </a>
        ))}

        <details ref={desktopMenuRef} className="portfolio-more">
          <summary>More ▾</summary>

          <div className="portfolio-dropdown">
            {additionalLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={closeMenus}>
                {link.label}
              </a>
            ))}

            <Link prefetch={false} href="/recruiter" onClick={closeMenus}>
              Recruiter view ↗
            </Link>
          </div>
        </details>
      </nav>

      {/* Mobile navigation */}

      <details ref={mobileMenuRef} className="portfolio-mobile-menu">
        <summary>
          <span>Menu</span>

          <span className="portfolio-menu-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </summary>

        <nav
          className="portfolio-mobile-nav"
          aria-label="Mobile navigation"
          data-lenis-prevent=""
        >
          {[...mainLinks, ...additionalLinks].map((link, index) => (
            <a key={link.id} href={`#${link.id}`} onClick={closeMenus}>
              <span className="mobile-nav-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              {link.label}
            </a>
          ))}

          <Link
            prefetch={false}
            href="/recruiter"
            onClick={closeMenus}
            className="mobile-recruiter-link"
          >
            Recruiter view ↗
          </Link>
        </nav>
      </details>
    </div>
  );
}
