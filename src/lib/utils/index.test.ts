import { describe, expect, it, vi } from "vitest";

import {
  calculateYearsExperience,
  cn,
  delay,
  formatDate,
  formatDateRange,
  isBrowser,
  slugify,
  truncate,
} from "./index";

describe("utility helpers", () => {
  it("merges class names with clsx semantics", () => {
    expect(cn("base", undefined, "active", false && "hidden")).toBe("base active");
  });

  it("formats a single date and open-ended date ranges with Present", () => {
    expect(formatDate("2024-01-15T00:00:00.000Z")).toBe("January 15, 2024");
    expect(formatDateRange("2024-01-15T00:00:00.000Z", "2024-02-20T00:00:00.000Z")).toBe(
      "January 15, 2024 - February 20, 2024"
    );
    expect(formatDateRange("2024-01-15T00:00:00.000Z", null)).toBe("January 15, 2024 - Present");
  });

  it("derives years of experience from the current year", () => {
    const currentYear = new Date().getFullYear();

    expect(calculateYearsExperience(currentYear - 4)).toBe(4);
  });

  it("slugifies text and truncates using the current trim-plus-ellipsis behavior", () => {
    expect(slugify(" Hello, World__Test Case ")).toBe("hello-world-test-case");
    expect(truncate("Hello world from tests", 12)).toBe("Hello world...");
    expect(truncate("Short text", 20)).toBe("Short text");
  });

  it("detects the browser environment and resolves delay promises", async () => {
    expect(isBrowser()).toBe(true);

    vi.useFakeTimers();
    const promise = delay(25);
    const spy = vi.fn();
    promise.then(spy);

    expect(spy).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(25);

    expect(spy).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
