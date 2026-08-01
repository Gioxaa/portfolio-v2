import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Section } from "./section";

describe("Section", () => {
  it("renders the title with the serif display font class", () => {
    render(<Section sectionId="about" title="About Me" />);
    const heading = screen.getByRole("heading", { name: "About Me" });
    expect(heading).toHaveClass("font-display");
  });
});
