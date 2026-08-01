import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsSection } from "./projects";

describe("ProjectsSection", () => {
  it("renders a terminal card centerpiece and featured project", () => {
    render(<ProjectsSection />);
    expect(screen.getAllByTestId("traffic-dot").length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText(/ls -la ~\/projects/i).length).toBeGreaterThan(0);
  });
});
