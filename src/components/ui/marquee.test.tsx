import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Marquee } from "./marquee";

describe("Marquee", () => {
  it("renders items twice for a seamless loop, second copy aria-hidden", () => {
    render(<Marquee items={["ALPHA", "BETA"]} ariaLabel="Keywords" />);
    const region = screen.getByRole("region", { name: "Keywords" });
    expect(region.querySelectorAll(".marquee-track")).toHaveLength(2);
    expect(screen.getAllByText("ALPHA")).toHaveLength(2);
    const tracks = region.querySelectorAll(".marquee-track");
    expect(tracks[1]).toHaveAttribute("aria-hidden", "true");
  });

  it("renders the ✦ separator between items", () => {
    render(<Marquee items={["A", "B"]} ariaLabel="Keywords" />);
    expect(screen.getAllByText("✦").length).toBeGreaterThanOrEqual(2);
  });
});
