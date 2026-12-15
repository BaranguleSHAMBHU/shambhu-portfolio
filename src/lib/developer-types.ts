export type Repository = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string | null;
};

export type LanguageStat = {
  name: string;
  count: number;
  percentage: number;
};

export type ActivityDay = {
  date: string;
  count: number;
};

export type GitHubProfile = {
  username: string;
  publicRepos: number;
  followers: number;
  following: number;
};

export type RepositoryStats = {
  stars: number;
  forks: number;
  analyzedRepos: number;
  languages: LanguageStat[];
  recentRepos: Repository[];
};

export type GitHubActivity = {
  totalEvents: number;
  days: ActivityDay[];
  sampleLimit: number;
};

export type LeetCodeStats = {
  username: string;
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  ranking: number | null;
};

export type DeveloperResponse = {
  github: GitHubProfile | null;
  repositories: RepositoryStats | null;
  activity: GitHubActivity | null;
  leetcode: LeetCodeStats | null;
  generatedAt: string;
};
