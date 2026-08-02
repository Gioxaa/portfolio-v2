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

const SEARCH_URL = "https://api.github.com/search/issues";
const PER_PAGE = 15;
const MAX_PAGES = 10;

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

export async function fetchContributions(
  username: string,
  token?: string
): Promise<OpenSourceContribution[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-sync",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const all: GitHubSearchItem[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = `${SEARCH_URL}?q=author:${encodeURIComponent(
      username
    )}&sort=created&order=desc&per_page=${PER_PAGE}&page=${page}`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`GitHub API error: ${res.status}`);
    }
    const data = (await res.json()) as { items: GitHubSearchItem[] };
    all.push(...data.items);
    if (data.items.length < PER_PAGE) break;
  }

  return mapContributions(all);
}
