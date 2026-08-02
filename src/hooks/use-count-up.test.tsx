import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCountUp } from "./use-count-up";

function Probe({ end, ...rest }: { end: number; [k: string]: unknown }) {
  const { ref, value, isComplete } = useCountUp({ end, ...rest });
  return (
    <span ref={ref} data-testid="probe">
      {value}|{isComplete ? "done" : "counting"}
    </span>
  );
}

describe("useCountUp", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts at zero and reaches the end value after duration elapses", () => {
    render(<Probe end={100} duration={1} startOnView={false} />);
    expect(screen.getByTestId("probe").textContent).toContain("0|");
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByTestId("probe").textContent).toContain("100|done");
  });

  it("applies prefix and suffix to the formatted value", () => {
    render(<Probe end={5} duration={1} prefix="+" suffix=" yrs" startOnView={false} />);
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByTestId("probe").textContent).toContain("+5 yrs|done");
  });

  it("starts counting only when the trigger element scrolls into view", () => {
    const callbacks: IntersectionObserverCallback[] = [];
    class TriggerObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds = [0.4];
      takeRecords = () => [];
      constructor(cb: IntersectionObserverCallback) {
        callbacks.push(cb);
      }
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }
    const original = window.IntersectionObserver;
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: TriggerObserver,
    });
    try {
      render(<Probe end={7} duration={1} />);
      // Not in view yet: value stays 0 even after time passes
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(screen.getByTestId("probe").textContent).toContain("0|");
      // Simulate entering the viewport
      act(() => {
        callbacks[0]([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
      });
      act(() => {
        vi.advanceTimersByTime(1100);
      });
      expect(screen.getByTestId("probe").textContent).toContain("7|done");
    } finally {
      Object.defineProperty(window, "IntersectionObserver", { writable: true, value: original });
    }
  });

  it("renders the final value immediately when prefers-reduced-motion is set", () => {
    const original = window.matchMedia;
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    render(<Probe end={42} duration={1} />);
    expect(screen.getByTestId("probe").textContent).toContain("42|done");
    Object.defineProperty(window, "matchMedia", { writable: true, value: original });
  });
});
