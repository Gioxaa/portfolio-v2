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
  it("paginates with per_page=15 and stops when total_count is reached", async () => {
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
      .mockResolvedValueOnce({ ok: true, json: async () => ({ items: page1, total_count: 20 }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ items: page2, total_count: 20 }) });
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
      vi.fn().mockResolvedValue({ ok: false, status: 403, headers: { get: () => "0" } })
    );
    await expect(fetchContributions("Gioxaa")).rejects.toThrow("GitHub API");
    vi.unstubAllGlobals();
  });

  it("keeps paginating past a short page when total_count says more remain", async () => {
    const page1 = Array.from({ length: 15 }, (_, i) => ({
      number: 9000 + i,
      title: `pr ${i}`,
      state: "open" as const,
      created_at: "2026-08-01T00:00:00Z",
      html_url: `https://github.com/x/y/pull/${9000 + i}`,
      repository_url: "https://api.github.com/repos/x/y",
      pull_request: { merged_at: null },
    }));
    const page2 = Array.from({ length: 10 }, (_, i) => ({
      number: 8000 + i,
      title: `pr ${i}`,
      state: "open" as const,
      created_at: "2026-06-01T00:00:00Z",
      html_url: `https://github.com/x/y/pull/${8000 + i}`,
      repository_url: "https://api.github.com/repos/x/y",
      pull_request: { merged_at: null },
    }));
    const page3 = Array.from({ length: 15 }, (_, i) => ({
      number: 7000 + i,
      title: `pr ${i}`,
      state: "open" as const,
      created_at: "2026-05-01T00:00:00Z",
      html_url: `https://github.com/x/y/pull/${7000 + i}`,
      repository_url: "https://api.github.com/repos/x/y",
      pull_request: { merged_at: null },
    }));

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: page1, total_count: 40 }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: page2, total_count: 40 }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: page3, total_count: 40 }),
      });
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchContributions("Gioxaa");

    expect(result).toHaveLength(40);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    vi.unstubAllGlobals();
  });

  it("retries once when rate-limited (403) then succeeds", async () => {
    const okPage = Array.from({ length: 3 }, (_, i) => ({
      number: 5000 + i,
      title: `pr ${i}`,
      state: "open" as const,
      created_at: "2026-04-01T00:00:00Z",
      html_url: `https://github.com/x/y/pull/${5000 + i}`,
      repository_url: "https://api.github.com/repos/x/y",
      pull_request: { merged_at: null },
    }));

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 403,
        headers: { get: () => "0" },
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: okPage, total_count: 3 }),
      });
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchContributions("Gioxaa");

    expect(result).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    vi.unstubAllGlobals();
  });

  it("excludes contributions to the user's own repositories", async () => {
    const items: GitHubSearchItem[] = [
      {
        number: 4,
        title: "perf(dashboard): single shared timer",
        state: "open",
        created_at: "2026-05-09T00:00:00Z",
        html_url: "https://github.com/Gioxaa/9router/pull/4",
        repository_url: "https://api.github.com/repos/Gioxaa/9router",
        pull_request: { merged_at: null },
      },
      {
        number: 9171,
        title: "fix(translator): translate Codex agent messages",
        state: "open",
        created_at: "2026-08-01T00:00:00Z",
        html_url: "https://github.com/diegosouzapw/OmniRoute/pull/9171",
        repository_url: "https://api.github.com/repos/diegosouzapw/OmniRoute",
        pull_request: { merged_at: null },
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items, total_count: 2 }),
      })
    );

    const result = await fetchContributions("Gioxaa");

    expect(result).toHaveLength(1);
    expect(result[0].repo).toBe("diegosouzapw/OmniRoute");
    vi.unstubAllGlobals();
  });

  it("excludes repositories listed in excludeRepos", async () => {
    const items: GitHubSearchItem[] = [
      {
        number: 26,
        title: "pull Muhammad Reyhan",
        state: "closed",
        created_at: "2026-01-01T00:00:00Z",
        html_url: "https://github.com/AdityaNugrahaPS/Algoritma-Pemrograman-TI-C/pull/26",
        repository_url: "https://api.github.com/repos/AdityaNugrahaPS/Algoritma-Pemrograman-TI-C",
        pull_request: { merged_at: "2026-01-02T00:00:00Z" },
      },
      {
        number: 10852,
        title: "fix(mobile): recover relay",
        state: "open",
        created_at: "2026-07-27T00:00:00Z",
        html_url: "https://github.com/stablyai/orca/pull/10852",
        repository_url: "https://api.github.com/repos/stablyai/orca",
        pull_request: { merged_at: null },
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items, total_count: 2 }),
      })
    );

    const result = await fetchContributions("Gioxaa", undefined, {
      excludeRepos: ["AdityaNugrahaPS/Algoritma-Pemrograman-TI-C"],
    });

    expect(result).toHaveLength(1);
    expect(result[0].repo).toBe("stablyai/orca");
    vi.unstubAllGlobals();
  });
});
