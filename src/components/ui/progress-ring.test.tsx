import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProgressRing } from "./progress-ring";

describe("ProgressRing", () => {
  it("renders an svg with a track circle and a progress circle", () => {
    const { container } = render(<ProgressRing value={4} max={5} ariaLabel="Years" />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg?.querySelectorAll("circle")).toHaveLength(2);
  });

  it("clamps progress to 100% when value exceeds max", () => {
    const { container } = render(<ProgressRing value={9} max={5} />);
    const progress = container.querySelector("circle[data-progress]");
    expect(progress).toBeInTheDocument();
    expect(progress?.getAttribute("stroke-dashoffset")).toBe("0");
  });
});
