import { render, screen } from "@testing-library/react";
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
});
