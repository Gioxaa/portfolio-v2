import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { githubContributions } from "@/content/github-contributions.generated";
import { OpenSourceSection } from "./open-source";

describe("OpenSourceSection", () => {
  it("renders every contribution row with status labels", () => {
    render(<OpenSourceSection />);

    expect(screen.getByRole("heading", { name: "Open Source" })).toBeInTheDocument();
    const rows = screen.getAllByTestId("contribution-row");
    expect(rows).toHaveLength(githubContributions.length);

    const merged = githubContributions.filter((c) => c.status === "merged").length;
    const open = githubContributions.filter((c) => c.status === "open").length;
    expect(screen.getAllByText("MERGED")).toHaveLength(merged);
    expect(screen.getAllByText("OPEN")).toHaveLength(open);
  });

  it("includes the OmniRoute contribution the user authored", () => {
    render(<OpenSourceSection />);
    expect(screen.getAllByText(/diegosouzapw\/OmniRoute/).length).toBeGreaterThanOrEqual(5);
  });

  it("renders the bug report issue with a CLOSED label", () => {
    render(<OpenSourceSection />);
    expect(
      screen.getByText(/\[BUG\] Build fails on release\/v3\.8\.0/)
    ).toBeInTheDocument();
    expect(screen.getByText("CLOSED")).toBeInTheDocument();
  });

  it("sorts newest-first by default", () => {
    render(<OpenSourceSection />);
    const rows = screen.getAllByTestId("contribution-row");
    expect(rows[0].textContent).toMatch(/(9171|9162)/);
  });

  it("groups by repo when the repo sort is selected", () => {
    render(<OpenSourceSection />);
    const repoSort = screen.getByRole("button", { name: /By repo/i });
    fireEvent.click(repoSort);
    const rows = screen.getAllByTestId("contribution-row");
    const repos = rows.map((r) => {
      const m = (r.textContent ?? "").match(/^(?:✓|○|×)([^\s]+)/);
      return m ? m[1] : "";
    });
    expect(repos.length).toBeGreaterThan(1);
    for (let i = 1; i < repos.length; i++) {
      expect(repos[i - 1].localeCompare(repos[i])).toBeLessThanOrEqual(0);
    }
  });
});
