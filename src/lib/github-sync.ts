import type { OpenSourceContribution } from "@/content/profile";

export interface GitHubSearchItem {
  number: number;
  title: string;
  state: "open" | "closed";
  created_at: string;
  html_url: string;
  repository_url: string;
  pull_request?: { merged_at: string | null };
}

interface GitHubSearchResponse {
  items: GitHubSearchItem[];
  total_count: number;
}

const SEARCH_URL = "https://api.github.com/search/issues";
const PER_PAGE = 15;
const MAX_PAGES = 67;
const MAX_RETRIES = 3;
const PAGE_DELAY_MS = 700;

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export function mapContributions(items: GitHubSearchItem[]): OpenSourceContribution[] {
  return items.map((item) => {
    const isPr = Boolean(item.pull_request);
    const status: OpenSourceContribution["status"] = isPr
      ? item.pull_request!.merged_at
        ? "merged"
        : item.state
      : item.state;
    return {
      repo: item.repository_url.split("/repos/")[1],
      description: item.title,
      status,
      url: item.html_url,
      date: item.created_at.slice(0, 10),
      kind: isPr ? "pr" : "issue",
    };
  });
}

export interface FetchContributionsOptions {
  excludeRepos?: string[];
}

export async function fetchContributions(
  username: string,
  token?: string,
  options: FetchContributionsOptions = {}
): Promise<OpenSourceContribution[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-sync",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const all: GitHubSearchItem[] = [];
  let totalCount = Number.POSITIVE_INFINITY;

  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = `${SEARCH_URL}?q=author:${encodeURIComponent(
      username
    )}&sort=created&order=desc&per_page=${PER_PAGE}&page=${page}`;

    let data: GitHubSearchResponse | null = null;
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      const res = await fetch(url, { headers });

      if (res.status === 403 || res.status === 429) {
        const retryAfter = Number(res.headers.get("Retry-After") ?? 10);
        await sleep(retryAfter * 1000);
        continue;
      }

      if (!res.ok) {
        throw new Error(`GitHub API error: ${res.status}`);
      }

      data = (await res.json()) as GitHubSearchResponse;
      break;
    }

    if (!data) {
      throw new Error("GitHub API error: rate limit exceeded after retries");
    }

    if (page === 1) {
      totalCount = data.total_count;
    }

    all.push(...data.items);

    if (all.length >= totalCount || data.items.length === 0) {
      break;
    }

    await sleep(PAGE_DELAY_MS);
  }

  const excluded = new Set(options.excludeRepos ?? []);
  const ownPrefix = `${username}/`;
  const filtered = all.filter(
    (item) => {
      const repo = item.repository_url.split("/repos/")[1];
      return !repo.startsWith(ownPrefix) && !excluded.has(repo);
    }
  );

  return mapContributions(filtered);
}
