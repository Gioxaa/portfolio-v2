import { describe, expect, it } from "vitest";

import {
  Easing,
  clamp,
  damp,
  distance,
  lerp,
  mapRange,
  mapRangeClamped,
  proximity,
} from "./easing";

describe("motion easing utilities", () => {
  it("linearly interpolates between values", () => {
    expect(lerp(10, 20, 0)).toBe(10);
    expect(lerp(10, 20, 0.25)).toBe(12.5);
    expect(lerp(10, 20, 1)).toBe(20);
  });

  it("damps toward the target using frame-rate-independent smoothing", () => {
    const result = damp(0, 100, 10, 0.016);

    expect(result).toBeCloseTo(14.7856, 4);
    expect(result).toBeGreaterThan(0);
    expect(result).toBeLessThan(100);
  });

  it("clamps and maps values across ranges", () => {
    expect(clamp(-10, 0, 100)).toBe(0);
    expect(clamp(50, 0, 100)).toBe(50);
    expect(clamp(150, 0, 100)).toBe(100);

    expect(mapRange(5, 0, 10, 0, 100)).toBe(50);
    expect(mapRangeClamped(15, 0, 10, 0, 100)).toBe(100);
    expect(mapRangeClamped(-5, 0, 10, 100, 0)).toBe(100);
  });

  it("calculates distance and proximity", () => {
    expect(distance(0, 0, 3, 4)).toBe(5);
    expect(proximity(0, 100)).toBe(1);
    expect(proximity(50, 100)).toBeCloseTo(0.5);
    expect(proximity(200, 100)).toBe(0);
  });

  it("keeps representative easing functions on their documented boundaries", () => {
    expect(Easing.linear(0.4)).toBe(0.4);
    expect(Easing.easeInOutQuad(0.5)).toBe(0.5);
    expect(Easing.easeOutExpo(1)).toBe(1);
    expect(Easing.easeOutElastic(0)).toBe(0);
    expect(Easing.easeOutElastic(1)).toBe(1);
    expect(Easing.easeOutBounce(0)).toBe(0);
    expect(Easing.easeOutBounce(1)).toBe(1);
  });
});
