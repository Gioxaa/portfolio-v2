import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { openSourceContributions } from "@/content/profile";
import { OpenSourceSection } from "./open-source";

describe("OpenSourceSection", () => {
  it("renders every contribution row with status labels", () => {
    render(<OpenSourceSection />);

    expect(screen.getByRole("heading", { name: "Open Source" })).toBeInTheDocument();
    const rows = screen.getAllByTestId("contribution-row");
    expect(rows).toHaveLength(openSourceContributions.length);

    const merged = openSourceContributions.filter((c) => c.status === "merged").length;
    const open = openSourceContributions.filter((c) => c.status === "open").length;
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
    expect(rows[0].textContent).toContain("9171");
    expect(rows[rows.length - 1].textContent).toMatch(/(976|980)/);
  });

  it("groups by repo when the repo sort is selected", () => {
    render(<OpenSourceSection />);
    const repoSort = screen.getByRole("button", { name: /By repo/i });
    fireEvent.click(repoSort);
    const rows = screen.getAllByTestId("contribution-row");
    const firstRepo = rows[0].textContent ?? "";
    expect(firstRepo).toContain("decolua/9router");
    const reps = rows.map((r) => r.textContent ?? "");
    expect(reps.filter((t) => t.includes("decolua/9router")).length).toBe(2);
  });
});
