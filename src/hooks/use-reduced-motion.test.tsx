import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { MotionProps } from "framer-motion";

import { getMotionProps, useReducedMotion } from "./use-reduced-motion";

type MatchMediaController = {
  setMatches: (next: boolean) => void;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
};

function mockMatchMedia(initialMatches: boolean): MatchMediaController {
  let matches = initialMatches;
  let handler: ((event: MediaQueryListEvent) => void) | undefined;

  const addEventListener = vi.fn(
    (_event: string, nextHandler: (event: MediaQueryListEvent) => void) => {
      handler = nextHandler;
    }
  );
  const removeEventListener = vi.fn(
    (_event: string, nextHandler: (event: MediaQueryListEvent) => void) => {
      if (handler === nextHandler) {
        handler = undefined;
      }
    }
  );

  vi.stubGlobal(
    "window",
    Object.assign(window, {
      matchMedia: vi.fn().mockImplementation(() => ({
        get matches() {
          return matches;
        },
        media: "(prefers-reduced-motion: reduce)",
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener,
        removeEventListener,
        dispatchEvent: vi.fn(),
      })),
    })
  );

  return {
    addEventListener,
    removeEventListener,
    setMatches(next: boolean) {
      matches = next;
      handler?.({ matches: next } as MediaQueryListEvent);
    },
  };
}

describe("useReducedMotion", () => {
  it("reads the initial reduced-motion preference and updates on change", async () => {
    const media = mockMatchMedia(true);
    const { result } = renderHook(() => useReducedMotion());

    await waitFor(() => {
      expect(result.current).toBe(true);
    });

    act(() => {
      media.setMatches(false);
    });

    await waitFor(() => {
      expect(result.current).toBe(false);
    });

    expect(media.addEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });

  it("removes the media query listener on unmount", () => {
    const media = mockMatchMedia(false);
    const { unmount } = renderHook(() => useReducedMotion());

    unmount();

    expect(media.removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });
});

describe("getMotionProps", () => {
  const fullMotion: MotionProps = {
    initial: { opacity: 0, y: 24, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -12 },
    whileHover: { opacity: 1, scale: 1.05 },
    transition: { duration: 0.4 },
  };

  it("returns full motion props when reduced motion is disabled", () => {
    expect(getMotionProps(fullMotion, false)).toBe(fullMotion);
  });

  it("prefers explicit reduced-motion props when provided", () => {
    const reducedMotion: MotionProps = {
      initial: { opacity: 0.25 },
      animate: { opacity: 1 },
    };

    expect(getMotionProps(fullMotion, true, reducedMotion)).toBe(reducedMotion);
  });

  it("falls back to opacity-only motion when reduced motion is enabled", () => {
    const result = getMotionProps(fullMotion, true);

    expect(result).toEqual({
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      whileHover: { opacity: 1 },
      transition: { duration: 0.4 },
    });
    expect(fullMotion.initial).toEqual({ opacity: 0, y: 24, scale: 0.9 });
  });
});
