"use client";

import { useEffect, useRef, useState } from "react";

const commands = [
  { title: "Home", id: "home", category: "Navigation" },
  { title: "Featured projects", id: "work", category: "Engineering" },
  { title: "Engineering Lab", id: "case-studies", category: "Engineering" },
  { title: "About me", id: "about", category: "Profile" },
  { title: "Technical skills", id: "skills", category: "Engineering" },
  { title: "Career journey", id: "journey", category: "Profile" },
  { title: "Achievements", id: "achievements", category: "Profile" },
  { title: "Leadership", id: "leadership", category: "Profile" },
  { title: "Research Laboratory", id: "research", category: "Research" },
  { title: "Project Archive", id: "archive", category: "Engineering" },
  { title: "Credentials", id: "credentials", category: "Profile" },
  { title: "Developer Dashboard", id: "dashboard", category: "Activity" },
  { title: "ShambhuOS Terminal", id: "interactive", category: "Experience" },
  { title: "Chess challenge", id: "chess", category: "Experience" },
  {
    title: "Contact me",
    id: "contact",
    category: "Profile",
  },
];

const externalLinks = [
  {
    title: "GitHub profile",
    href: "https://github.com/BaranguleSHAMBHU",
  },
  {
    title: "LinkedIn profile",
    href: "https://www.linkedin.com/in/shambhu7171/",
  },
  {
    title: "LeetCode profile",
    href: "https://leetcode.com/u/Shambhu7171/",
  },
  {
    title: "View resume",
    href: "/documents/Shambhu_Barangule_Resume.pdf",
  },
];

export function jumpToSection(id: string) {
  const target = document.getElementById(id);

  if (!target) return false;

  if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);

  target.scrollIntoView({
    behavior: "auto",
    block: "start",
  });

  return true;
}

export default function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  function openPalette() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    setQuery("");
    dialog.showModal();
    searchRef.current?.focus();
  }

  function closePalette() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (dialog.open) {
          dialog.close();
        } else {
          setQuery("");
          dialog.showModal();
          searchRef.current?.focus();
        }
      }
    }

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const search = query.trim().toLowerCase();

  const visibleCommands = commands.filter((command) =>
    `${command.title} ${command.category}`.toLowerCase().includes(search),
  );

  const visibleLinks = externalLinks.filter((link) =>
    link.title.toLowerCase().includes(search),
  );

  function navigate(id: string) {
    closePalette();
    jumpToSection(id);
  }

  return (
    <>
      <button
        type="button"
        className="command-launcher"
        onClick={openPalette}
        aria-label="Open command palette"
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">⌘</span>
        <span>Command</span>
        <kbd>Ctrl K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="command-dialog"
        aria-labelledby="command-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePalette();
          }
        }}
      >
        <div className="command-content">
          <div className="command-header">
            <div>
              <span>SHAMBHUOS / QUICK ACCESS</span>
              <h2 id="command-heading">Go anywhere.</h2>
            </div>

            <button
              type="button"
              onClick={closePalette}
              aria-label="Close command palette"
            >
              ESC
            </button>
          </div>

          <input
            ref={searchRef}
            type="search"
            className="command-search"
            placeholder="Search sections, projects, profiles..."
            aria-label="Search navigation commands"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && visibleCommands.length > 0) {
                navigate(visibleCommands[0].id);
              }
            }}
          />

          <div className="command-results" data-lenis-prevent="">
            {visibleCommands.length > 0 && (
              <p className="command-group-label">NAVIGATION</p>
            )}

            {visibleCommands.map((command) => (
              <button
                type="button"
                key={command.id}
                className="command-item"
                onClick={() => navigate(command.id)}
              >
                <span>{command.title}</span>
                <small>{command.category}</small>
                <span aria-hidden="true">↗</span>
              </button>
            ))}

            {visibleLinks.length > 0 && (
              <p className="command-group-label">PROFILES & DOCUMENTS</p>
            )}

            {visibleLinks.map((link) => (
              <a
                key={link.title}
                className="command-item"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closePalette}
              >
                <span>{link.title}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}

            {visibleCommands.length === 0 && visibleLinks.length === 0 && (
              <p className="command-empty">No matching commands.</p>
            )}
          </div>

          <div className="command-footer">
            <span>Enter — Navigate to first section</span>
            <span>Esc — Close</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
