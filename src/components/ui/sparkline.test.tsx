import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Sparkline } from "./sparkline";

describe("Sparkline", () => {
  it("renders an svg with area fill, line path, and an end-point dot with halo", () => {
    const { container } = render(<Sparkline data={[1, 3, 2, 5, 4, 7, 9]} />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg?.querySelectorAll("path").length).toBeGreaterThanOrEqual(2);
    expect(svg?.querySelectorAll("circle").length).toBeGreaterThanOrEqual(2);
  });

  it("returns null for fewer than two data points", () => {
    const { container } = render(<Sparkline data={[5]} />);
    expect(container.querySelector("svg")).toBeNull();
  });
});
