import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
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

  it("mentions open-source contributions in the summary, not as a section", () => {
    render(<ResumePage />);
    expect(screen.queryByText("Open Source Contributions")).toBeNull();
    expect(screen.getByText(/open-source PRs merged into third-party projects/i)).toBeInTheDocument();
  });

  it("renders featured project and skills without level badges", () => {
    render(<ResumePage />);
    expect(screen.getByText(/Raso Minang/i)).toBeInTheDocument();
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.queryByText("Expert")).toBeNull();
    expect(screen.queryByText("Proficient")).toBeNull();
  });

  it("renders contact links in the header but no buttons", () => {
    render(<ResumePage />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getAllByRole("link").length).toBeGreaterThanOrEqual(3);
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Email" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  });
});
