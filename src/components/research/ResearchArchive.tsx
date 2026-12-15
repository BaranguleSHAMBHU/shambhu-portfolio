"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

const categories = ["All", "Backend", "Full Stack", "AI", "Blockchain", "Mobile"] as const;
type Category = (typeof categories)[number];
type ArchiveProject = {
  name: string;
  category: Exclude<Category, "All">;
  focus: string;
  description: string;
  tech: string[];
  repo: string;
  accent: string;
  featured?: boolean;
};

const github = "https://github.com/BaranguleSHAMBHU/";
const projects: ArchiveProject[] = [
  { name: "DBVerse", category: "Backend", focus: "Database engineering", description: "A Git-inspired approach to version control and collaboration for relational databases.", tech: ["PostgreSQL", "Node.js", "React", "Docker"], repo: github + "DBVerse", accent: "#a78bfa", featured: true },
  { name: "CloudCart", category: "Backend", focus: "Event-driven commerce", description: "An e-commerce backend exploring order management, REST APIs, asynchronous events, caching and payment integration.", tech: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "Redis", "Razorpay"], repo: github + "CloudCart", accent: "#38bdf8", featured: true },
  { name: "Donorly", category: "Full Stack", focus: "Social impact", description: "A blood donation platform connecting donors and organizations through camp management and role-based workflows.", tech: ["React", "Node.js", "Express", "MongoDB"], repo: github + "Donorly", accent: "#fb7185", featured: true },
  { name: "Retinal AI", category: "AI", focus: "Applied machine learning", description: "An application exploring deep learning for retinal image analysis through a mobile client and Python API.", tech: ["Python", "FastAPI", "DenseNet169", "React Native"], repo: github + "Retinal-AI", accent: "#2dd4bf", featured: true },
  { name: "Blockchain E-Voting", category: "Blockchain", focus: "Decentralized applications", description: "A project exploring blockchain-based electronic voting workflows.", tech: ["Blockchain", "E-voting"], repo: github + "blockchain-e-voting-system", accent: "#fbbf24" },
  { name: "Online OPD Appointment", category: "Mobile", focus: "Healthcare applications", description: "An appointment booking application for coordinating patient and doctor workflows, including in-clinic and video consultations.", tech: ["Android", "Firebase"], repo: github + "Online-OPD-Appointment-Booking", accent: "#60a5fa" },
  { name: "Adoptimal", category: "Full Stack", focus: "Animal adoption", description: "A web platform connecting prospective adopters with animal shelters and organizing pet listings.", tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"], repo: github + "Adoptimal", accent: "#f9a8d4" },
];

const results = [
  { name: "Baseline", value: 0.514, color: "#77758d" },
  { name: "Few-shot personalization", value: 0.620, color: "#a78bfa" },
];

export default function ResearchArchive() {
  const [selectedResult, setSelectedResult] = useState(1);
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const visible = projects.filter((project) => {
    const matchesCategory = category === "All" || category === project.category;
    const searchable = [project.name, project.category, project.focus, project.description, ...project.tech].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(normalized);
  });

  return (
    <>
      <section id="research" className="ra-section" aria-labelledby="ra-research-heading">
        <div className="section-kicker"><span>05</span> / RESEARCH LABORATORY</div>
        <h2 className="section-title" id="ra-research-heading">Beyond the<br /><span>known.</span></h2>
        <p className="section-description">I explore questions that extend beyond building applications, from machine learning generalization to relational database version control.</p>

        <div className="ra-research-grid">
          <article className="ra-panel ra-eeg">
            <div className="ra-meta"><span>01 / APPLIED RESEARCH</span><span>APR – SEP 2026</span></div>
            <h3>Learning across patients.</h3>
            <p className="ra-subtitle">IEEE Computer Society Bangalore Chapter · IAMPro’26</p>
            <p>During a six-month research internship, I worked on EEG preprocessing, cross-patient machine learning, few-shot personalization and explainable AI using the CHB-MIT dataset.</p>
            <div className="ra-metrics">
              <div><strong>18</strong><span>PATIENTS EVALUATED</span></div>
              <div><strong>10%</strong><span>TARGET-PATIENT DATA</span></div>
              <div><strong>+0.106</strong><span>MEAN ROC-AUC CHANGE</span></div>
            </div>
            <figure className="ra-chart" aria-labelledby="ra-chart-caption">
              <figcaption id="ra-chart-caption">MEAN ROC-AUC / REPORTED EVALUATION RESULTS</figcaption>
              {results.map((result, index) => (
                <button type="button" className="ra-chart-row" key={result.name} aria-pressed={selectedResult === index} onClick={() => setSelectedResult(index)}>
                  <span className="ra-chart-label"><span>{result.name}</span><strong>{result.value.toFixed(3)}</strong></span>
                  <span className="ra-chart-track" aria-hidden="true"><span className="ra-chart-bar" style={{ width: `${result.value * 100}%`, backgroundColor: result.color }} /></span>
                </button>
              ))}
              <div className="ra-chart-axis" aria-hidden="true"><span>0.00</span><span>0.25</span><span>0.50</span><span>0.75</span><span>1.00</span></div>
              <p className="ra-result-detail" aria-live="polite">{selectedResult === 0 ? "Baseline: mean ROC-AUC of 0.514 before few-shot personalization." : "Personalization: mean ROC-AUC of 0.620, an absolute increase of 0.106 over the baseline."}</p>
              <p className="ra-note">Reported results from leave-one-patient-out evaluation across 18 patients, with personalization using 10% of target-patient data. ROC-AUC is not classification accuracy or proof of clinical readiness.</p>
            </figure>
            <div className="tech-tags">{["EEG", "CHB-MIT", "LOPO", "Few-shot learning", "SHAP"].map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>

          <article className="ra-panel ra-db">
            <div className="ra-meta"><span>02 / DATABASE RESEARCH</span><span>IN DEVELOPMENT</span></div>
            <h3>DBVerse.</h3>
            <p className="ra-subtitle">Final-year engineering research project</p>
            <p>Exploring Git-inspired version control and collaborative workflows for relational databases. The research manuscript is prepared, and development is ongoing.</p>
            <div className="ra-status-list">
              <div><span>Implementation</span><strong>In progress</strong></div>
              <div><span>Research manuscript</span><strong>Prepared</strong></div>
              <div><span>Patent-related work</span><strong>In progress</strong></div>
              <div><span>Paper publication</span><strong>Planned</strong></div>
            </div>
            <div className="ra-note ra-private">Detailed unpublished research and technical findings are not included here while patent-related work is ongoing.</div>
            <a className="ra-inline-link" href="#case-studies">Explore the illustrative engineering demo <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section id="archive" className="ra-section ra-archive" aria-labelledby="ra-archive-heading">
        <div className="section-kicker"><span>06</span> / PROJECT ARCHIVE</div>
        <h2 className="section-title" id="ra-archive-heading">Built with<br /><span>purpose.</span></h2>
        <p className="section-description">Explore my engineering projects by domain, technology or name. Each entry links to its source repository.</p>
        <div className="ra-controls">
          <label className="ra-search"><span>SEARCH PROJECTS</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Java, AI, PostgreSQL…" /></label>
          <div className="ra-filters" role="group" aria-label="Filter projects by domain">
            {categories.map((item) => <button type="button" key={item} aria-pressed={category === item} className={category === item ? "ra-filter active" : "ra-filter"} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <div className="ra-results" aria-live="polite">SHOWING {visible.length} OF {projects.length} PROJECTS</div>
        {visible.length > 0 ? (
          <div className="ra-project-grid">
            {visible.map((project) => (
              <article className="ra-project" key={project.name} style={{ "--ra-accent": project.accent } as CSSProperties}>
                <div className="ra-project-top"><span className="ra-project-mark" aria-hidden="true">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span><span>{project.featured ? "FEATURED" : "ARCHIVE"}</span></div>
                <div className="ra-project-focus">{project.category} / {project.focus}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tech-tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a className="ra-repo-link" href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} source code on GitHub (opens in a new tab)`}>View source code <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        ) : (
          <div className="ra-empty"><h3>No matching projects.</h3><p>Try another technology or reset the filters.</p><button type="button" onClick={() => { setCategory("All"); setQuery(""); }}>Reset filters</button></div>
        )}
        <a className="ra-inline-link ra-all-repos" href="https://github.com/BaranguleSHAMBHU" target="_blank" rel="noopener noreferrer">Explore my GitHub profile <span aria-hidden="true">↗</span></a>
      </section>
    </>
  );
}
