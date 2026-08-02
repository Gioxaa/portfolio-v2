import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutSection } from "./about";
import { SkillsSection } from "./skills";
import { BugHuntingSection } from "./bug-hunting";
import { ResumeSection } from "./resume";

describe("sections", () => {
  it("renders serif section titles across sections", () => {
    render(<AboutSection />);
    render(<SkillsSection />);
    render(<BugHuntingSection />);
    render(<ResumeSection />);
    expect(screen.getAllByRole("heading", { level: 2 }).length).toBeGreaterThanOrEqual(4);
    screen.getAllByRole("heading", { level: 2 }).forEach((h) => {
      expect(h).toHaveClass("font-display");
    });
  });
});
