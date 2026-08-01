import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TerminalCard } from "./terminal-card";

describe("TerminalCard", () => {
  it("renders title bar with three traffic-light dots and the path label", () => {
    render(<TerminalCard title="frey@portfolio: ~/projects">body</TerminalCard>);
    const dots = screen.getAllByTestId("traffic-dot");
    expect(dots).toHaveLength(3);
    expect(screen.getByText("frey@portfolio: ~/projects")).toBeInTheDocument();
    expect(screen.getByText("body")).toBeInTheDocument();
  });
});
