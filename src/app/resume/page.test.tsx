import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { openSourceContributions } from "@/content/profile";
import ResumePage from "./page";

describe("ResumePage", () => {
  it("renders the professional title and quantified summary", () => {
    render(<ResumePage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Muhammad Reyhan");
    expect(screen.getByText("Security-Focused Full-Stack Developer")).toBeInTheDocument();
    expect(screen.getByText(/open-source PRs merged/i)).toBeInTheDocument();
  });

  it("renders security research with the critical disclosure description", () => {
    render(<ResumePage />);
    expect(screen.getByText("Security Research")).toBeInTheDocument();
    expect(screen.getByText(/17 vulnerabilities disclosed \(6 critical/i)).toBeInTheDocument();
    expect(screen.getByText("CRITICAL")).toBeInTheDocument();
  });

  it("renders open source contributions grouped by repo", () => {
    render(<ResumePage />);
    expect(screen.getByText("Open Source Contributions")).toBeInTheDocument();
    expect(screen.getAllByText(/diegosouzapw\/OmniRoute/i).length).toBeGreaterThan(0);
    const merged = openSourceContributions.filter((c) => c.status === "merged").length;
    expect(screen.getByText(new RegExp(`${merged} pull requests merged`))).toBeInTheDocument();
  });

  it("renders featured project and skills without level badges", () => {
    render(<ResumePage />);
    expect(screen.getByText(/Raso Minang/i)).toBeInTheDocument();
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.queryByText("Expert")).toBeNull();
    expect(screen.queryByText("Proficient")).toBeNull();
  });

  it("renders no interactive elements - static printable document only", () => {
    render(<ResumePage />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });
});
