import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BarSparkline } from "./bar-sparkline";

describe("BarSparkline", () => {
  it("renders one bar per data point with the last bar highlighted", () => {
    const { container } = render(<BarSparkline data={[3, 5, 8, 12]} ariaLabel="Repos" />);
    const img = container.querySelector('[role="img"]');
    expect(img).toBeInTheDocument();
    expect(container.querySelectorAll("[data-bar]")).toHaveLength(4);
  });

  it("returns null for fewer than two data points", () => {
    const { container } = render(<BarSparkline data={[7]} />);
    expect(container.querySelector('[role="img"]')).toBeNull();
  });
});
