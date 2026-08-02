import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "./hero";

describe("HeroSection", () => {
  it("renders key redesign landmarks: marquee, stat cells with count-up, serif headline", () => {
    render(<HeroSection />);
    expect(
      screen.getByRole("region", { name: /Scrolling keywords/i })
    ).toBeInTheDocument();
    expect(screen.getAllByTestId("stat-cell").length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByTestId("stat-count").length).toBeGreaterThanOrEqual(3);
    expect(screen.getByTestId("stat-bar")).toBeInTheDocument();
    expect(screen.getByTestId("stat-ring")).toBeInTheDocument();
    expect(screen.getByTestId("stat-area")).toBeInTheDocument();
    expect(screen.getByTestId("stat-sparkline")).toBeInTheDocument();
    expect(screen.getAllByRole("img").length).toBeGreaterThanOrEqual(4);
  });
});
