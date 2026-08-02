import { describe, expect, it, vi } from "vitest";
import {
  fetchContributions,
  mapContributions,
  type GitHubSearchItem,
} from "./github-sync";

describe("mapContributions", () => {
  it("maps PR items with merged/open/closed status and pr kind", () => {
    const items: GitHubSearchItem[] = [
      {
        number: 9171,
        title: "fix(translator): translate Codex agent messages",
        state: "open",
        created_at: "2026-08-01T00:00:00Z",
        html_url: "https://github.com/diegosouzapw/OmniRoute/pull/9171",
        repository_url: "https://api.github.com/repos/diegosouzapw/OmniRoute",
        pull_request: { merged_at: null },
      },
      {
        number: 2159,
        title: "fix(openai-responses): emit reasoning summary",
        state: "closed",
        created_at: "2026-05-11T00:00:00Z",
        html_url: "https://github.com/diegosouzapw/OmniRoute/pull/2159",
        repository_url: "https://api.github.com/repos/diegosouzapw/OmniRoute",
        pull_request: { merged_at: "2026-05-12T00:00:00Z" },
      },
    ];

    const mapped = mapContributions(items);

    expect(mapped).toEqual([
      {
        repo: "diegosouzapw/OmniRoute",
        description: "fix(translator): translate Codex agent messages",
        status: "open",
        url: "https://github.com/diegosouzapw/OmniRoute/pull/9171",
        date: "2026-08-01",
        kind: "pr",
      },
      {
        repo: "diegosouzapw/OmniRoute",
        description: "fix(openai-responses): emit reasoning summary",
        status: "merged",
        url: "https://github.com/diegosouzapw/OmniRoute/pull/2159",
        date: "2026-05-11",
        kind: "pr",
      },
    ]);
  });

  it("maps closed PR without merged_at as closed, and issues as issue kind", () => {
    const items: GitHubSearchItem[] = [
      {
        number: 2,
        title: "fix(ui): repair built-in theme switching",
        state: "closed",
        created_at: "2026-07-23T00:00:00Z",
        html_url: "https://github.com/FyyWannaFly/FyyUI/pull/2",
        repository_url: "https://api.github.com/repos/FyyWannaFly/FyyUI",
        pull_request: { merged_at: null },
      },
      {
        number: 2160,
        title: "[BUG] Build fails on release/v3.8.0",
        state: "closed",
        created_at: "2026-05-11T00:00:00Z",
        html_url: "https://github.com/diegosouzapw/OmniRoute/issues/2160",
        repository_url: "https://api.github.com/repos/diegosouzapw/OmniRoute",
      },
    ];

    const mapped = mapContributions(items);
    expect(mapped[0].status).toBe("closed");
    expect(mapped[0].kind).toBe("pr");
    expect(mapped[1].kind).toBe("issue");
    expect(mapped[1].status).toBe("closed");
  });
});

describe("fetchContributions", () => {
  it("paginates with per_page=15 and stops when a page returns fewer than 15", async () => {
    const page1 = Array.from({ length: 15 }, (_, i) => ({
      number: 9000 + i,
      title: `pr ${i}`,
      state: "open" as const,
      created_at: "2026-08-01T00:00:00Z",
      html_url: `https://github.com/x/y/pull/${9000 + i}`,
      repository_url: "https://api.github.com/repos/x/y",
      pull_request: { merged_at: null },
    }));
    const page2 = Array.from({ length: 5 }, (_, i) => ({
      number: 8000 + i,
      title: `pr ${i}`,
      state: "closed" as const,
      created_at: "2026-05-01T00:00:00Z",
      html_url: `https://github.com/x/y/pull/${8000 + i}`,
      repository_url: "https://api.github.com/repos/x/y",
      pull_request: { merged_at: null },
    }));

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ items: page1 }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ items: page2 }) });
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchContributions("Gioxaa");

    expect(result).toHaveLength(20);
    const urls = fetchMock.mock.calls.map((c) => String(c[0]));
    expect(urls[0]).toContain("per_page=15&page=1");
    expect(urls[1]).toContain("per_page=15&page=2");
    expect(fetchMock).toHaveBeenCalledTimes(2);
    vi.unstubAllGlobals();
  });

  it("throws when the API responds with an error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({ ok: false, status: 403 })
    );
    await expect(fetchContributions("Gioxaa")).rejects.toThrow("GitHub API");
    vi.unstubAllGlobals();
  });
});
