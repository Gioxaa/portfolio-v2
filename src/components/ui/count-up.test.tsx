import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CountUp } from "./count-up";

describe("CountUp", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders with tabular-nums class and reaches final value", () => {
    render(<CountUp end={50} suffix="+" startOnView={false} data-testid="count" />);
    const el = screen.getByTestId("count");
    expect(el).toHaveClass("tabular-nums");
    act(() => vi.advanceTimersByTime(2000));
    expect(el.textContent).toBe("50+");
  });
});
