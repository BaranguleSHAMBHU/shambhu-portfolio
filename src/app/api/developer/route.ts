import { NextResponse, connection } from "next/server";

import type {
  DeveloperResponse,
  GitHubProfile,
  RepositoryStats,
  GitHubActivity,
  LeetCodeStats,
} from "@/lib/developer-types";

const GITHUB_USERNAME = "BaranguleSHAMBHU";
const LEETCODE_USERNAME = "Shambhu7171";

const CACHE_SECONDS = 900;
const SAMPLE_LIMIT = 100;

const GITHUB_API = "https://api.github.com";

type RawGitHubUser = {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
};

type RawRepository = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string | null;
  fork: boolean;
  private: boolean;
};

type RawEvent = {
  created_at: string;
};

type LeetCodeSubmission = {
  difficulty: string;
  count: number;
};

type RawLeetCodeResponse = {
  data?: {
    matchedUser?: {
      username: string;
      profile?: {
        ranking: number;
      };
      submitStats?: {
        acSubmissionNum: LeetCodeSubmission[];
      };
    } | null;
  };
  errors?: unknown[];
};

/* =========================================
   GITHUB API HELPER
========================================= */

async function githubFetch<T>(endpoint: string): Promise<T | null> {
  try {
    const response = await fetch(`${GITHUB_API}${endpoint}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "Shambhu-Portfolio",
      },
      next: {
        revalidate: CACHE_SECONDS,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.warn("GitHub API returned:", response.status);

      return null;
    }

    return (await response.json()) as T;
  } catch {
    console.warn("GitHub API unavailable.");
    return null;
  }
}

/* =========================================
   GITHUB PROFILE
========================================= */

async function getGitHubProfile(): Promise<GitHubProfile | null> {
  const user = await githubFetch<RawGitHubUser>(`/users/${GITHUB_USERNAME}`);

  if (!user || typeof user.public_repos !== "number") {
    return null;
  }

  return {
    username: user.login,
    publicRepos: user.public_repos,
    followers: user.followers,
    following: user.following,
  };
}

/* =========================================
   REPOSITORY ANALYTICS
========================================= */

async function getRepositories(): Promise<RepositoryStats | null> {
  const response = await githubFetch<RawRepository[]>(
    `/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&direction=desc&per_page=${SAMPLE_LIMIT}`,
  );

  if (!Array.isArray(response)) {
    return null;
  }

  const repos = response.filter((repo) => !repo.private);

  const stars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);

  const forks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);

  // Count each non-fork repository's primary language.

  const languageCounts: Record<string, number> = {};

  repos
    .filter((repo) => !repo.fork)
    .forEach((repo) => {
      if (repo.language) {
        languageCounts[repo.language] =
          (languageCounts[repo.language] ?? 0) + 1;
      }
    });

  const totalLanguageRepos = Object.values(languageCounts).reduce(
    (sum, count) => sum + count,
    0,
  );

  const languages = Object.entries(languageCounts)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / totalLanguageRepos) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const recentRepos = repos.slice(0, 6).map((repo) => ({
    name: repo.name,
    description: repo.description,
    url: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    pushedAt: repo.pushed_at,
  }));

  return {
    stars,
    forks,
    analyzedRepos: repos.length,
    languages,
    recentRepos,
  };
}

/* =========================================
   GITHUB PUBLIC ACTIVITY
========================================= */

async function getGitHubActivity(): Promise<GitHubActivity | null> {
  const events = await githubFetch<RawEvent[]>(
    `/users/${GITHUB_USERNAME}/events/public?per_page=${SAMPLE_LIMIT}`,
  );

  if (!Array.isArray(events)) {
    return null;
  }

  const dayCounts: Record<string, number> = {};
  const now = new Date();

  // Initialize the most recent 30 UTC calendar dates.

  for (let offset = 29; offset >= 0; offset--) {
    const date = new Date(now);

    date.setUTCDate(date.getUTCDate() - offset);

    const key = date.toISOString().slice(0, 10);

    dayCounts[key] = 0;
  }

  events.forEach((event) => {
    const date = event.created_at.slice(0, 10);

    if (date in dayCounts) {
      dayCounts[date]++;
    }
  });

  const days = Object.entries(dayCounts).map(([date, count]) => ({
    date,
    count,
  }));

  return {
    totalEvents: days.reduce((sum, day) => sum + day.count, 0),
    days,
    sampleLimit: SAMPLE_LIMIT,
  };
}

/* =========================================
   LEETCODE GRAPHQL INTEGRATION
========================================= */

async function getLeetCodeStats(): Promise<LeetCodeStats | null> {
  const query = `
    query PortfolioStats($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          username: LEETCODE_USERNAME,
        },
      }),
      next: {
        revalidate: CACHE_SECONDS,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.warn("LeetCode API returned:", response.status);

      return null;
    }

    const result = (await response.json()) as RawLeetCodeResponse;

    const user = result.data?.matchedUser;

    const stats = user?.submitStats?.acSubmissionNum;

    if (!user || !Array.isArray(stats) || result.errors?.length) {
      return null;
    }

    function count(difficulty: string) {
      return stats?.find((item) => item.difficulty === difficulty)?.count;
    }

    const totalSolved = count("All");
    const easy = count("Easy");
    const medium = count("Medium");
    const hard = count("Hard");

    if (
      typeof totalSolved !== "number" ||
      typeof easy !== "number" ||
      typeof medium !== "number" ||
      typeof hard !== "number"
    ) {
      return null;
    }

    return {
      username: user.username,
      totalSolved,
      easy,
      medium,
      hard,
      ranking: user.profile?.ranking ?? null,
    };
  } catch {
    console.warn("LeetCode API unavailable.");
    return null;
  }
}

/* =========================================
   MAIN API ENDPOINT
========================================= */

export async function GET() {
  // Prevent request-time data from being prerendered
  // with Next.js Cache Components enabled.

  await connection();

  const [github, repositories, activity, leetcode] = await Promise.all([
    getGitHubProfile(),
    getRepositories(),
    getGitHubActivity(),
    getLeetCodeStats(),
  ]);

  const data: DeveloperResponse = {
    github,
    repositories,
    activity,
    leetcode,
    generatedAt: new Date().toISOString(),
  };

  const allAvailable = Boolean(github && repositories && activity && leetcode);

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": allAvailable
        ? "public, max-age=0, s-maxage=900, stale-while-revalidate=300"
        : "public, max-age=0, s-maxage=60",
    },
  });
}
