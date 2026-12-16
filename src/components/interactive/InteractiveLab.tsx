"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import CommandPalette, { jumpToSection } from "./CommandPalette";
import ChessChallenge from "./ChessChallenge";

type TerminalEntry = {
  command?: string;
  output: string;
};

const initialEntries: TerminalEntry[] = [
  {
    output: "ShambhuOS v1.0 — Personal Engineering Environment",
  },
  {
    output: "System initialized successfully. Type 'help' to explore.",
  },
];

const navigation: Record<string, string> = {
  home: "home",
  work: "work",
  about: "about",
  "case-studies": "case-studies",
  achievements: "achievements",
  leadership: "leadership",
  interactive: "interactive",
  skills: "skills",
  journey: "journey",
  research: "research",
  archive: "archive",
  credentials: "credentials",
  dashboard: "dashboard",
  chess: "chess",
  contact: "contact",
};

export default function InteractiveLab() {
  const [entries, setEntries] = useState<TerminalEntry[]>(initialEntries);

  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const terminal = terminalRef.current;

    if (terminal) {
      terminal.scrollTop = terminal.scrollHeight;
    }
  }, [entries]);

  function execute(rawCommand: string) {
    const value = rawCommand.trim();

    if (!value) return;

    const command = value.toLowerCase();

    setHistory((previous) => [...previous, value]);
    setHistoryIndex(history.length + 1);
    setInput("");

    if (command === "clear") {
      setEntries([]);
      return;
    }

    let output: string;

    switch (command) {
      case "help":
        output = [
          "AVAILABLE COMMANDS",
          "",
          "whoami       — Personal introduction",
          "skills       — Technical expertise",
          "projects     — Engineering projects",
          "research     — Research experience",
          "achievements — Awards and recognition",
          "education    — Academic background",
          "contact      — Contact information",
          "socials      — Developer profiles",
          "resume       — Open my resume",
          "chess        — Open chess challenge",
          "ls           — List available sections",
          "cd <section> — Navigate to a section",
          "date         — Current local time",
          "clear        — Clear terminal",
          "",
          "Some hidden commands are waiting to be discovered.",
        ].join("\n");
        break;

      case "whoami":
        output = [
          "Shambhu Barangule",
          "Backend Engineer · Cloud Enthusiast",
          "Research-Driven Builder",
          "",
          "Computer Engineering Honors student.",
          "Passionate about scalable systems and cloud infrastructure.",
        ].join("\n");
        break;

      case "skills":
        output = [
          "BACKEND",
          "Java, Spring Boot, Node.js, REST APIs",
          "",
          "INFRASTRUCTURE",
          "AWS, Docker, Apache Kafka, Redis",
          "",
          "DATABASES",
          "PostgreSQL, MySQL, MongoDB",
          "",
          "FRONTEND & AI",
          "React, TypeScript, Python, FastAPI",
        ].join("\n");
        break;

      case "projects":
        output = [
          "01  DBVerse",
          "02  CloudCart",
          "03  Donorly",
          "04  Retinal AI",
          "05  Blockchain E-Voting",
          "06  Online OPD Appointment",
          "07  Adoptimal",
          "",
          "Type 'cd archive' to explore all projects.",
        ].join("\n");
        break;

      case "research":
        output = [
          "IEEE IAMPro’26 — Research Internship",
          "April – September 2026",
          "EEG, machine learning and explainable AI.",
          "",
          "DBVerse — Database version control research",
          "Manuscript prepared; publication planned.",
          "",
          "Type 'cd research' for the research showcase.",
        ].join("\n");
        break;

      case "achievements":
        output = [
          "Second Place — CodeZila Hackathon",
          "Best Team Award — CodeVerse Hackathon",
          "International Finalist — IEEE YESIST12 Maker Fair",
          "First Runner-Up — IEEE Field2Frame",
          "Global Top 1000 — IEEEXtreme 19.0",
        ].join("\n");
        break;

      case "education":
        output = [
          "B.E. Computer Engineering (Honors)",
          "MMIT, Pune",
          "CGPA: 9.31/10",
          "Expected graduation: 2027",
          "",
          "Diploma in Computer Engineering",
          "Government Polytechnic Pune",
          "Score: 89.07%",
        ].join("\n");
        break;

      case "contact":
        output = [
          "Email: shambhubar9356@gmail.com",
          "",
          "Open to software engineering opportunities,",
          "research collaborations and international roles.",
        ].join("\n");
        break;

      case "socials":
        output = [
          "GitHub: github.com/BaranguleSHAMBHU",
          "LinkedIn: linkedin.com/in/shambhu7171/",
          "LeetCode: leetcode.com/u/Shambhu7171/",
        ].join("\n");
        break;

      case "resume":
        window.open(
          "/documents/Shambhu_Barangule_Resume.pdf",
          "_blank",
          "noopener,noreferrer",
        );

        output = "Opening the public resume.";
        break;

      case "chess":
        jumpToSection("chess");

        output = [
          "CHESS CHALLENGE UNLOCKED",
          "Player rating: 1600 on Chess.com",
          "White to move. Find mate in one.",
        ].join("\n");
        break;

      case "ls":
        output = Object.keys(navigation).join("  ");
        break;

      case "date":
        output = new Date().toLocaleString("en-IN");
        break;

      // Hidden commands and Easter eggs

      case "sudo":
      case "sudo su":
        output = "Permission denied. Nice try, engineer.";
        break;

      case "coffee":
        output = "Coffee status: essential developer infrastructure.";
        break;

      case "matrix":
        output = [
          "01010011 01000010",
          "SYSTEM DECODED",
          "You found a hidden command.",
        ].join("\n");
        break;

      case "ping":
        output = "Pong! ShambhuOS is responsive.";
        break;

      case "secret":
        output = [
          "EASTER EGG UNLOCKED",
          "",
          "The best engineers never stop asking why.",
          "Stay curious. Keep building.",
        ].join("\n");
        break;

      default: {
        if (command.startsWith("cd ")) {
          const destination = command.slice(3).trim();
          const section = Object.hasOwn(navigation, destination) ? navigation[destination] : undefined;

          output =
            section && jumpToSection(section)
              ? `Navigating to /${destination}`
              : `Unknown section: ${destination}. Type 'ls'.`;
        } else {
          output = `Command not found: ${value}\nType 'help' for available commands.`;
        }
      }
    }

    setEntries((previous) => [...previous, { command: value, output }]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    execute(input);
  }

  function navigateHistory(direction: number) {
    const next = Math.max(
      0,
      Math.min(history.length, historyIndex + direction),
    );

    setHistoryIndex(next);
    setInput(history[next] ?? "");
  }

  return (
    <section
      id="interactive"
      className="interactive-section"
      aria-labelledby="interactive-heading"
    >
      <CommandPalette />

      <div className="section-kicker">
        <span>09</span> / INTERACTIVE EXPERIENCES
      </div>

      <h2 className="section-title" id="interactive-heading">
        Curiosity
        <br />
        <span>unlocked.</span>
      </h2>

      <p className="section-description">
        This is more than a portfolio. Explore my digital environment, discover
        hidden commands and challenge yourself.
      </p>

      <div className="interactive-shortcut">
        <span>QUICK NAVIGATION</span>
        <p>Press Ctrl + K or Cmd + K to go anywhere.</p>
      </div>

      <div className="interactive-grid">
        <article className="interactive-terminal">
          <div className="interactive-panel-label">
            01 / DEVELOPER ENVIRONMENT
          </div>

          <h3>ShambhuOS.</h3>

          <p className="interactive-description">
            A little experiment inspired by the tools developers use every day.
          </p>

          <div className="os-window">
            <div className="os-titlebar">
              <div className="os-dots">
                <span />
                <span />
                <span />
              </div>

              <span>shambhu@portfolio: ~</span>
              <span>v1.0</span>
            </div>

            <div
              ref={terminalRef}
              className="os-output"
              role="log"
              aria-live="polite"
              data-lenis-prevent=""
            >
              {entries.map((entry, index) => (
                <div key={index} className="os-entry">
                  {entry.command && (
                    <div className="os-command">
                      <span>shambhu@portfolio:~$</span> {entry.command}
                    </div>
                  )}

                  <div className="os-response">{entry.output}</div>
                </div>
              ))}
            </div>

            <form className="os-form" onSubmit={submit}>
              <span aria-hidden="true">$</span>

              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    navigateHistory(-1);
                  }

                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    navigateHistory(1);
                  }
                }}
                autoComplete="off"
                spellCheck={false}
                aria-label="Terminal command"
                placeholder="Type a command..."
              />

              <button type="submit">Run ↵</button>
            </form>
          </div>

          <div className="os-quick-commands">
            {["help", "whoami", "skills", "projects", "chess", "clear"].map(
              (command) => (
                <button
                  type="button"
                  key={command}
                  onClick={() => execute(command)}
                >
                  {command}
                </button>
              ),
            )}
          </div>

          <p className="os-note">
            Interactive portfolio terminal. No system-level commands are
            executed.
          </p>
        </article>

        <ChessChallenge />
      </div>

      <div className="interactive-footer">
        <span>EXPERIMENTATION / STRATEGY / CREATIVITY</span>

        <span>There may be more hidden in this universe.</span>
      </div>
    </section>
  );
}
