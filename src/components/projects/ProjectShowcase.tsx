"use client";

import { useState } from "react";

type Stage = {
  name: string;
  description: string;
};

type Project = {
  name: string;
  category: string;
  subtitle: string;
  description: string;
  challenge: string;
  solution: string;
  tech: string[];
  color: string;
  action: string;
  stages: Stage[];
  url: string;
};

const projects: Project[] = [
  {
    name: "DBVerse",
    category: "DATABASE ENGINEERING",
    subtitle: "Version control for databases.",
    description:
      "A Git-inspired system for version control, isolation, collaboration and recovery in relational databases.",
    challenge:
      "Traditional relational databases do not provide a Git-like workflow for tracking and reversing application-level data changes.",
    solution:
      "DBVerse introduces database branching, activity tracking and row-level recovery.",
    tech: ["PostgreSQL", "Node.js", "React", "Docker"],
    color: "#a78bfa",
    action: "Execute next operation",
    url: "https://github.com/BaranguleSHAMBHU/DBVerse",
    stages: [
      {
        name: "Delete record",
        description: "A product record is removed from the database.",
      },
      {
        name: "Restore record",
        description: "The original record is recovered using rollback.",
      },
    ],
  },
  {
    name: "CloudCart",
    category: "BACKEND ENGINEERING",
    subtitle: "Beyond traditional e-commerce.",
    description:
      "An event-driven e-commerce project exploring asynchronous processing, caching and backend system design.",
    challenge:
      "Order processing and downstream operations can become tightly coupled and difficult to scale.",
    solution:
      "Spring Boot services, PostgreSQL, Kafka events and Redis caching form the foundation of the backend.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "Redis", "Docker"],
    color: "#38bdf8",
    action: "Process next stage",
    url: "https://github.com/BaranguleSHAMBHU/CloudCart",
    stages: [
      {
        name: "REST API",
        description: "An order request reaches the backend.",
      },
      {
        name: "PostgreSQL",
        description: "The order is stored in the database.",
      },
      {
        name: "Kafka",
        description: "An order-created event is published.",
      },
      {
        name: "Consumer",
        description: "The consumer receives the order event.",
      },
      {
        name: "Notification",
        description: "A downstream notification is simulated.",
      },
    ],
  },
  {
    name: "Donorly",
    category: "FULL-STACK ENGINEERING",
    subtitle: "Technology with a purpose.",
    description:
      "A digital platform connecting blood donors and organizations through organized donation opportunities.",
    challenge:
      "Donors and organizations need a simpler way to discover and coordinate blood donation camps.",
    solution:
      "A unified platform with role-based authentication, camp management and donor dashboards.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    color: "#fb7185",
    action: "Continue donor journey",
    url: "https://github.com/BaranguleSHAMBHU/Donorly",
    stages: [
      {
        name: "Organization",
        description: "An organization creates a donation camp.",
      },
      {
        name: "Discovery",
        description: "A donor discovers an available camp.",
      },
      {
        name: "Participation",
        description: "The donor participates in the donation process.",
      },
      {
        name: "History",
        description: "Donation activity is reflected in the dashboard.",
      },
    ],
  },
  {
    name: "Retinal AI",
    category: "AI ENGINEERING",
    subtitle: "Intelligence beyond the interface.",
    description:
      "An application exploring deep learning for retinal image analysis through a mobile interface and Python backend.",
    challenge:
      "Connecting a trained image classification model to an accessible application requires a reliable inference pipeline.",
    solution:
      "A React Native application communicates with a FastAPI backend containing a DenseNet model.",
    tech: ["Python", "FastAPI", "DenseNet169", "React Native"],
    color: "#2dd4bf",
    action: "Run next inference stage",
    url: "https://github.com/BaranguleSHAMBHU/Retinal-AI",
    stages: [
      {
        name: "Image input",
        description: "A sample image enters the pipeline.",
      },
      {
        name: "Preprocessing",
        description: "The input is prepared for the model.",
      },
      {
        name: "DenseNet169",
        description: "The classification stage is illustrated.",
      },
      {
        name: "API response",
        description: "The model output is returned to the client.",
      },
    ],
  },
];

export default function ProjectShowcase() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);

  const project = projects[selected];
  const finished = step === project.stages.length;

  function selectProject(index: number) {
    setSelected(index);
    setStep(0);
  }

  function nextStep() {
    setStep((current) => Math.min(current + 1, project.stages.length));
  }

  return (
    <section
      id="case-studies"
      className="showcase-section"
      style={
        {
          "--project-accent": project.color,
        } as React.CSSProperties
      }
    >
      <div className="section-kicker">
        <span>01.1</span> / ENGINEERING LAB
      </div>

      <h2 className="section-title">
        Under the
        <br />
        <span>hood.</span>
      </h2>

      <p className="section-description">
        Explore the architecture, engineering decisions and workflows behind my
        projects. Don&apos;t just read about them — interact with them.
      </p>

      {/* Project selector */}
      <div className="lab-tabs" aria-label="Select a project">
        {projects.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === index}
            className={selected === index ? "lab-tab active" : "lab-tab"}
            onClick={() => selectProject(index)}
          >
            <span className="project-tab-number">0{index + 1}</span>
            <span className="project-tab-name">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="lab-container" key={project.name}>
        {/* Project information */}
        <div className="lab-information">
          <div className="lab-category">{project.category}</div>

          <h3>{project.name}</h3>

          <h4>{project.subtitle}</h4>

          <p>{project.description}</p>

          <div className="lab-info-block">
            <span>01 / THE CHALLENGE</span>
            <p>{project.challenge}</p>
          </div>

          <div className="lab-info-block">
            <span>02 / THE SOLUTION</span>
            <p>{project.solution}</p>
          </div>

          <div className="tech-tags">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          {project.url && (
            <a
              className="lab-external"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              View source code ↗
            </a>
          )}
        </div>

        {/* Interactive demonstration */}
        <div className="lab-demo">
          <div className="lab-window">
            <div className="lab-window-header">
              <div className="lab-window-dots">
                <span />
                <span />
                <span />
              </div>

              <span>{project.name.toLowerCase()}.demo</span>
              <span className="lab-live">SIMULATION</span>
            </div>

            <div className="lab-window-body">
              {selected === 0 ? (
                <>
                  <div className="lab-caption">DATABASE / products</div>

                  <div className="lab-table-wrapper">
                    <table className="lab-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>PRODUCT</th>
                          <th>PRICE</th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr>
                          <td>101</td>
                          <td>Keyboard</td>
                          <td>₹2,499</td>
                        </tr>

                        {step !== 1 && (
                          <tr className={step === 2 ? "restored-row" : ""}>
                            <td>102</td>
                            <td>Monitor</td>
                            <td>₹12,999</td>
                          </tr>
                        )}

                        <tr>
                          <td>103</td>
                          <td>Mouse</td>
                          <td>₹799</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="lab-terminal" aria-live="polite">
                    {step === 0 && (
                      <>
                        <div>$ SELECT * FROM products;</div>
                        <div className="terminal-muted">
                          3 records returned.
                        </div>
                      </>
                    )}

                    {step === 1 && (
                      <>
                        <div>$ DELETE FROM products WHERE id = 102;</div>
                        <div className="terminal-error">
                          Record deleted. 2 records remaining.
                        </div>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <div>$ DBVerse recovery initiated</div>
                        <div className="terminal-success">
                          Record 102 restored successfully.
                        </div>
                        <div className="terminal-muted">
                          3 records returned.
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <div className="pipeline">
                  <div className="lab-caption">SYSTEM / EXECUTION FLOW</div>

                  {project.stages.map((stage, index) => (
                    <div
                      key={stage.name}
                      className={
                        index < step
                          ? "pipeline-node complete"
                          : "pipeline-node"
                      }
                    >
                      <div className="pipeline-indicator">
                        {index < step ? "✓" : index + 1}
                      </div>

                      <div>
                        <strong>{stage.name}</strong>
                        <p>{stage.description}</p>
                      </div>

                      <span className="pipeline-state">
                        {index < step ? "DONE" : "WAITING"}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="lab-progress-label">
                <span>EXECUTION PROGRESS</span>
                <span>
                  {step}/{project.stages.length}
                </span>
              </div>

              <div className="lab-progress">
                <div
                  style={{
                    width: `${(step / project.stages.length) * 100}%`,
                  }}
                />
              </div>

              <div className="lab-controls">
                <button
                  type="button"
                  className="lab-run-button"
                  disabled={finished}
                  onClick={nextStep}
                >
                  {finished
                    ? "Execution complete ✓"
                    : selected === 0
                      ? step === 0
                        ? "Delete record"
                        : "Restore record"
                      : project.action}
                </button>

                <button
                  type="button"
                  className="lab-reset-button"
                  onClick={() => setStep(0)}
                >
                  Reset
                </button>
              </div>

              <p className="lab-status" aria-live="polite">
                {step === 0
                  ? "Ready to execute."
                  : project.stages[step - 1].description}
              </p>
            </div>
          </div>

          <p className="lab-disclaimer">
            Interactive educational simulation. No live backend or real user
            data is connected.
          </p>
        </div>
      </div>
    </section>
  );
}
