"use client";

import { useState, useMemo, useSyncExternalStore, Component } from "react";

import type { CSSProperties, ReactNode } from "react";

import dynamic from "next/dynamic";
import { useSceneVisibility } from "@/hooks/useSceneVisibility";
import { skills, categories } from "./skills-data";

type Category = (typeof categories)[number];

const SkillsScene = dynamic(() => import("./SkillsScene"), {
  ssr: false,
  loading: () => (
    <div className="skills-scene-fallback">
      INITIALIZING TECHNOLOGY UNIVERSE...
    </div>
  ),
});

// Disable the 3D scene on smaller screens and
// for users who prefer reduced motion.

const mediaQuery =
  "(min-width: 900px) and (prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(mediaQuery);

  media.addEventListener("change", callback);

  return () => media.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(mediaQuery).matches;
}

function getServerSnapshot() {
  return false;
}

// Prevent a WebGL rendering error from crashing
// the entire portfolio.

class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="skills-scene-fallback">
          3D rendering unavailable. You can still explore every technology.
        </div>
      );
    }

    return this.props.children;
  }
}

export default function SkillsUniverse() {
  const [category, setCategory] = useState<Category>("All");

  const [selected, setSelected] = useState("Java");

  const [autoRotate, setAutoRotate] = useState(false);
  const [sceneElement, setSceneElement] = useState<HTMLDivElement | null>(null);
  const { near, visible } = useSceneVisibility(sceneElement, "350px");

  const show3D = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const visibleSkills = useMemo(
    () =>
      skills.filter(
        (skill) => category === "All" || skill.category === category,
      ),
    [category],
  );

  const activeSkill =
    skills.find((skill) => skill.name === selected) ?? skills[0];

  function changeCategory(value: Category) {
    setCategory(value);

    const filtered = skills.filter(
      (skill) => value === "All" || skill.category === value,
    );

    if (!filtered.some((skill) => skill.name === selected)) {
      setSelected(filtered[0].name);
    }
  }

  return (
    <section
      id="skills"
      className="skills-section"
      style={
        {
          "--skill-accent": activeSkill.color,
        } as CSSProperties
      }
    >
      <div className="section-kicker">
        <span>03</span> / TECHNOLOGY UNIVERSE
      </div>

      <h2 className="section-title">
        Connected by
        <br />
        <span>curiosity.</span>
      </h2>

      <p className="section-description">
        Every technology is a building block. Together, they form the systems I
        engineer. Explore my technical ecosystem.
      </p>

      {/* Category filters */}

      <div className="skill-filters" aria-label="Filter technologies">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            className={
              category === item ? "skill-filter active" : "skill-filter"
            }
            onClick={() => changeCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="skills-layout">
        {/* 3D visualization */}

        <div className="skills-visual" ref={setSceneElement}>
          <div className="skills-visual-header">
            <span>FIG 02 — TECHNOLOGY NETWORK</span>

            <span>{visibleSkills.length} ACTIVE NODES</span>
          </div>

          {show3D ? (
            <>
              <div className="skills-canvas">
                {near ? <SceneBoundary>
                  <SkillsScene
                    skills={visibleSkills}
                    selected={selected}
                    onSelect={setSelected}
                    autoRotate={autoRotate && visible}
                    active={visible}
                  />
                </SceneBoundary> : <div className="skills-scene-fallback">Technology universe loads when you approach.</div>}
              </div>

              <div className="skills-visual-footer">
                <span>DRAG TO ROTATE · SELECT A NODE</span>

                <button
                  type="button"
                  aria-pressed={autoRotate}
                  disabled={!near}
                  onClick={() => setAutoRotate((value) => !value)}
                >
                  {autoRotate ? "Pause rotation" : "Auto rotate"}
                </button>
              </div>
            </>
          ) : (
            <div className="skills-mobile-core">
              <div className="mobile-orbit">
                <div className="mobile-core">SB.</div>
              </div>

              <p>Explore the technology network below.</p>
            </div>
          )}
        </div>

        {/* Selected technology information */}

        <div className="skill-details" aria-live="polite">
          <div className="skill-details-top">
            <span>SELECTED TECHNOLOGY</span>

            <span className="skill-status-dot" />
          </div>

          <div className="skill-symbol" style={{ color: activeSkill.color }}>
            {activeSkill.short}
          </div>

          <div className="skill-category">{activeSkill.category}</div>

          <h3>{activeSkill.name}</h3>

          <p>{activeSkill.description}</p>

          <div className="skill-detail-block">
            <span>PRACTICAL EXPERIENCE</span>

            <p>{activeSkill.experience}</p>
          </div>

          <div className="skill-detail-block">
            <span>RELATED PROJECTS / EXPERIENCE</span>

            <div className="skill-projects">
              {activeSkill.projects.map((project) => (
                <span key={project}>{project}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible technology selection */}

      <div className="skill-grid" aria-label="Select a technology">
        {visibleSkills.map((skill) => (
          <button
            key={skill.name}
            type="button"
            aria-pressed={selected === skill.name}
            className={
              selected === skill.name ? "skill-item selected" : "skill-item"
            }
            style={
              {
                "--node-color": skill.color,
              } as CSSProperties
            }
            onClick={() => setSelected(skill.name)}
          >
            <span className="skill-item-dot" />

            <span>{skill.name}</span>

            <span className="skill-item-arrow">↗</span>
          </button>
        ))}
      </div>

      <div className="skills-bottom">
        <span>CONTINUOUS LEARNING / ENGINEERING</span>

        <span>{skills.length} TECHNOLOGIES · 4 DOMAINS</span>
      </div>
    </section>
  );
}
