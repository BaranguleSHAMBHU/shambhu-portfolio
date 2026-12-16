"use client";

import { useEffect, useState } from "react";

import {
  Activity,
  GitBranch,
  Star,
  Users,
  Code2,
  Database,
  ArrowUpRight,
  RefreshCw,
  GitFork,
  Terminal,
  Clock,
} from "lucide-react";

import type { DeveloperResponse } from "@/lib/developer-types";
import { useSceneVisibility } from "@/hooks/useSceneVisibility";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const GITHUB_URL = "https://github.com/BaranguleSHAMBHU";

const LEETCODE_URL = "https://leetcode.com/u/Shambhu7171/";

const languageColors: Record<string, string> = {
  Java: "#f97316",
  JavaScript: "#facc15",
  TypeScript: "#3b82f6",
  Python: "#38bdf8",
  HTML: "#fb7185",
  CSS: "#a78bfa",
  PHP: "#818cf8",
  "C++": "#ec4899",
  C: "#94a3b8",
  Solidity: "#64748b",
  Kotlin: "#c084fc",
  Shell: "#4ade80",
};

function formatNumber(value: number | null | undefined) {
  return typeof value === "number" ? value.toLocaleString("en-IN") : "—";
}

function formatDate(value: string | null) {
  if (!value) return "Date unavailable";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function activityLevel(count: number) {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export default function DeveloperDashboard() {
  const [sectionElement, setSectionElement] = useState<HTMLElement | null>(null);
  const { near } = useSceneVisibility(sectionElement, "650px");
  const [data, setData] = useState<DeveloperResponse | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  const [requestId, setRequestId] = useState(0);

  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  /* =====================================
     FETCH OUR SERVER-SIDE API
  ===================================== */

  useEffect(() => {
    if (!near && requestId === 0) return;
    const controller = new AbortController();

    async function loadDashboard() {
      try {
        const response = await fetch("/api/developer", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const result = (await response.json()) as DeveloperResponse;

        if (!controller.signal.aborted) {
          setData(result);
          setError(false);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadDashboard();

    return () => controller.abort();
  }, [requestId, near]);

  function refresh() {
    setLoading(true);
    setError(false);
    setSelectedDay(null);
    setRequestId((value) => value + 1);
  }

  const github = data?.github;
  const repositories = data?.repositories;
  const activity = data?.activity;
  const leetcode = data?.leetcode;

  const selectedActivity = activity?.days.find(
    (day) => day.date === selectedDay,
  );

  const metrics = [
    {
      title: "Public repositories",
      value: github?.publicRepos,
      icon: GitBranch,
      color: "#a78bfa",
    },
    {
      title: "GitHub followers",
      value: github?.followers,
      icon: Users,
      color: "#38bdf8",
    },
    {
      title: "Repository stars",
      value: repositories?.stars,
      icon: Star,
      color: "#fbbf24",
    },
    {
      title: "Problems solved",
      value: leetcode?.totalSolved,
      icon: Code2,
      color: "#4ade80",
    },
  ];

  const difficulties = [
    {
      name: "Easy",
      count: leetcode?.easy,
      color: "#4ade80",
    },
    {
      name: "Medium",
      count: leetcode?.medium,
      color: "#fbbf24",
    },
    {
      name: "Hard",
      count: leetcode?.hard,
      color: "#fb7185",
    },
  ];

  const availableSources = [github, repositories, activity, leetcode].filter(
    Boolean,
  ).length;

  return (
    <section
      ref={setSectionElement}
      id="dashboard"
      className="developer-section"
      aria-labelledby="dashboard-heading"
    >
      {/* Section introduction */}

      <div className="section-kicker">
        <span>08</span> / DEVELOPER COMMAND CENTER
      </div>

      <h2 id="dashboard-heading" className="section-title">
        Code never
        <br />
        <span>stands still.</span>
      </h2>

      <p className="section-description">
        A window into my development activity, open-source repositories and
        problem-solving journey.
      </p>

      {/* Dashboard status bar */}

      <div className="dev-statusbar">
        <div className="dev-status-title">
          <Terminal size={20} />

          <div>
            <strong>Developer telemetry</strong>
            <span>PUBLIC PROFILE DATA</span>
          </div>
        </div>

        <div className="dev-status-actions">
          <span
            className={`dev-status ${
              !loading && !error && availableSources === 4 ? "online" : ""
            }`}
            role="status"
          >
            <span className="dev-status-dot" />

            {loading
              ? near || requestId > 0 ? "SYNCING" : "READY TO SYNC"
              : error
                ? "CONNECTION ERROR"
                : availableSources === 4
                  ? "CONNECTED"
                  : availableSources > 0
                    ? "PARTIAL DATA"
                    : "DATA UNAVAILABLE"}
          </span>

          <button
            type="button"
            className="dev-refresh"
            onClick={refresh}
            disabled={loading && (near || requestId > 0)}
            aria-label="Reload developer data"
          >
            <RefreshCw size={16} className={loading && (near || requestId > 0) ? "dev-spinning" : ""} />
            Reload
          </button>
        </div>
      </div>

      {error && (
        <p className="dev-error" role="alert">
          Developer data is temporarily unavailable. You can still visit my
          GitHub and LeetCode profiles below.
        </p>
      )}

      {/* Metric cards */}

      <div className="dev-metrics">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.title}
              className="dev-metric"
              style={{
                color: metric.color,
              }}
            >
              <div className="dev-metric-icon">
                <Icon size={22} />
              </div>

              {loading && !data ? (
                <div className="dev-skeleton" />
              ) : (
                <strong className="dev-metric-value">
                  <AnimatedCounter value={metric.value} duration={1500} />
                </strong>
              )}

              <span>{metric.title}</span>
            </article>
          );
        })}
      </div>

      {/* Activity and language analytics */}

      <div className="dev-grid">
        {/* GitHub public event heatmap */}

        <article className="dev-panel">
          <div className="dev-panel-header">
            <div>
              <span>01 / GITHUB ACTIVITY</span>
              <h3>Building consistently.</h3>
            </div>

            <Activity size={24} />
          </div>

          <div className="dev-activity-count">
            <strong>{formatNumber(activity?.totalEvents)}</strong>

            <span>Public events in the retrieved sample</span>
          </div>

          {activity ? (
            <>
              <div className="dev-heatmap">
                {activity.days.map((day) => (
                  <button
                    key={day.date}
                    type="button"
                    className={`dev-day level-${activityLevel(day.count)} ${
                      selectedDay === day.date ? "selected" : ""
                    }`}
                    title={`${day.date}: ${day.count} sampled public events`}
                    aria-label={`${day.date}: ${
                      day.count
                    } sampled public events`}
                    aria-pressed={selectedDay === day.date}
                    onClick={() => setSelectedDay(day.date)}
                  />
                ))}
              </div>

              <div className="dev-heatmap-legend">
                <span>Less</span>

                {[0, 1, 2, 3, 4].map((level) => (
                  <div key={level} className={`dev-day level-${level}`} />
                ))}

                <span>More</span>
              </div>

              <div className="dev-day-details" aria-live="polite">
                {selectedActivity
                  ? `${selectedActivity.date}: ${selectedActivity.count} public events`
                  : "Select a date to explore activity."}
              </div>
            </>
          ) : (
            <div className="dev-unavailable">
              {loading
                ? "Loading GitHub activity..."
                : "Activity data is unavailable."}
            </div>
          )}

          <p className="dev-note">
            Last 30 UTC calendar dates, based on up to 100 recent public events.
            This is not the official GitHub contribution calendar. Empty dates
            may reflect limited API coverage.
          </p>

          <a
            className="dev-link"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Full GitHub contribution profile
            <ArrowUpRight size={15} />
          </a>
        </article>

        {/* Programming languages */}

        <article className="dev-panel">
          <div className="dev-panel-header">
            <div>
              <span>02 / LANGUAGE ANALYTICS</span>

              <h3>My coding ecosystem.</h3>
            </div>

            <Database size={24} />
          </div>

          {repositories && repositories.languages.length > 0 ? (
            <>
              <div className="dev-language-track">
                {repositories.languages.map((lang) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.percentage}%`}
                    style={{
                      flexGrow: lang.count,
                      background: languageColors[lang.name] ?? "#a78bfa",
                    }}
                  />
                ))}
              </div>

              <div className="dev-languages">
                {repositories.languages.slice(0, 8).map((lang) => (
                  <div key={lang.name} className="dev-language">
                    <div>
                      <span
                        className="dev-language-dot"
                        style={{
                          background: languageColors[lang.name] ?? "#a78bfa",
                        }}
                      />

                      <span>{lang.name}</span>
                    </div>

                    <div>
                      <small>{lang.count} repos</small>

                      <strong>{lang.percentage}%</strong>
                    </div>
                  </div>
                ))}
              </div>

              <p className="dev-note">
                Primary language distribution among non-fork repositories with a
                detected language. Not a measure of lines of code or skill
                proficiency.
              </p>
            </>
          ) : (
            <div className="dev-unavailable">
              {loading
                ? "Analyzing repositories..."
                : "Language data is unavailable."}
            </div>
          )}
        </article>
      </div>

      {/* LeetCode dashboard */}

      <article className="dev-panel dev-leetcode">
        <div className="dev-panel-header">
          <div>
            <span>03 / PROBLEM SOLVING</span>
            <h3>Thinking algorithmically.</h3>
          </div>

          <Code2 size={26} />
        </div>

        {leetcode ? (
          <div className="dev-leetcode-layout">
            {/* Solved problems ring */}

            <div className="dev-solved-ring">
              <svg viewBox="0 0 160 160">
                <circle
                  cx="80"
                  cy="80"
                  r="65"
                  fill="none"
                  stroke="#252533"
                  strokeWidth="10"
                />

                {difficulties.map((item, index) => {
                  const total = Math.max(leetcode.totalSolved, 1);

                  const circumference = 2 * Math.PI * 65;

                  const previous = difficulties
                    .slice(0, index)
                    .reduce(
                      (sum, difficulty) => sum + (difficulty.count ?? 0),
                      0,
                    );

                  const length = ((item.count ?? 0) / total) * circumference;

                  const offset = (previous / total) * circumference;

                  return (
                    <circle
                      key={item.name}
                      cx="80"
                      cy="80"
                      r="65"
                      fill="none"
                      stroke={item.color}
                      strokeWidth="10"
                      strokeDasharray={`${length} ${Math.max(
                        0,
                        circumference - length,
                      )}`}
                      strokeDashoffset={-offset}
                      transform="rotate(-90 80 80)"
                    />
                  );
                })}
              </svg>

              <div className="dev-ring-content">
                <strong className="metric-number--donut">
                  <AnimatedCounter
                    value={leetcode.totalSolved}
                    duration={1800}
                  />
                </strong>

                <span>PROBLEMS SOLVED</span>
              </div>
            </div>

            {/* Difficulty breakdown */}

            <div className="dev-difficulties">
              {difficulties.map((item) => (
                <div key={item.name} className="dev-difficulty">
                  <div>
                    <span style={{ color: item.color }}>{item.name}</span>

                    <strong>{formatNumber(item.count)}</strong>
                  </div>

                  <div className="dev-difficulty-track">
                    <div
                      style={{
                        width: `${
                          ((item.count ?? 0) /
                            Math.max(leetcode.totalSolved, 1)) *
                          100
                        }%`,
                        background: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="dev-ranking">
                <span>GLOBAL PROFILE RANKING</span>

                <strong>
                  {leetcode.ranking !== null
                    ? `#${formatNumber(leetcode.ranking)}`
                    : "—"}
                </strong>
              </div>
            </div>
          </div>
        ) : (
          <div className="dev-unavailable">
            <Code2 size={35} />

            <p>
              {loading
                ? "Loading problem-solving statistics..."
                : "LeetCode statistics are temporarily unavailable."}
            </p>

            <small>My public profile remains accessible.</small>
          </div>
        )}

        <a
          href={LEETCODE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="dev-link"
        >
          Explore my LeetCode profile
          <ArrowUpRight size={15} />
        </a>
      </article>

      {/* Recent repositories */}

      <article className="dev-panel dev-repositories">
        <div className="dev-panel-header">
          <div>
            <span>04 / REPOSITORY ACTIVITY</span>

            <h3>Recently pushed.</h3>
          </div>

          <GitBranch size={24} />
        </div>

        {repositories && repositories.recentRepos.length > 0 ? (
          <div className="dev-repo-grid">
            {repositories.recentRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="dev-repo-card"
              >
                <div className="dev-repo-top">
                  <GitBranch size={20} />

                  <ArrowUpRight size={17} />
                </div>

                <h4>{repo.name}</h4>

                <p>
                  {repo.description ??
                    "Explore the repository and its source code."}
                </p>

                <div className="dev-repo-meta">
                  {repo.language && (
                    <span>
                      <i
                        style={{
                          background:
                            languageColors[repo.language] ?? "#a78bfa",
                        }}
                      />

                      {repo.language}
                    </span>
                  )}

                  <span>
                    <Star size={12} />
                    {repo.stars}
                  </span>

                  <span>
                    <GitFork size={12} />
                    {repo.forks}
                  </span>
                </div>

                <div className="dev-repo-date">
                  <Clock size={12} />

                  {formatDate(repo.pushedAt)}
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="dev-unavailable">
            {loading
              ? "Loading repositories..."
              : "Repository data is unavailable."}
          </div>
        )}

        <a
          href={`${GITHUB_URL}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="dev-link"
        >
          View all GitHub repositories
          <ArrowUpRight size={15} />
        </a>
      </article>

      {/* Data transparency */}

      <div className="dev-footer">
        <div>
          <span>GITHUB REST / LEETCODE GRAPHQL</span>

          {data && (
            <small>
              Response generated:{" "}
              {data.generatedAt.replace("T", " ").slice(0, 16)} UTC
            </small>
          )}

          {repositories && (
            <small>
              Stars and language analytics are based on{" "}
              {repositories.analyzedRepos} retrieved public repositories
              (maximum 100).
            </small>
          )}
        </div>

        <span>15-MINUTE DATA REVALIDATION</span>
      </div>
    </section>
  );
}
