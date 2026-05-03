import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { useTheme } from "./use-theme";

describe("useTheme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "";
  });

  it("defaults to dark theme and persists it after mount", async () => {
    const { result } = renderHook(() => useTheme());

    await waitFor(() => {
      expect(result.current.theme).toBe("dark");
      expect(document.documentElement).toHaveClass("dark");
    });

    expect(localStorage.getItem("portfolio-theme")).toBe("dark");
    expect(document.documentElement).not.toHaveClass("light");
  });

  it("hydrates from localStorage and applies the stored class", async () => {
    localStorage.setItem("portfolio-theme", "light");

    const { result } = renderHook(() => useTheme());

    await waitFor(() => {
      expect(result.current.theme).toBe("light");
      expect(document.documentElement).toHaveClass("light");
    });

    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("toggles and explicitly sets the theme while keeping localStorage in sync", async () => {
    const { result } = renderHook(() => useTheme());

    await waitFor(() => {
      expect(result.current.theme).toBe("dark");
    });

    act(() => {
      result.current.toggleTheme();
    });

    await waitFor(() => {
      expect(result.current.theme).toBe("light");
      expect(document.documentElement).toHaveClass("light");
    });

    expect(localStorage.getItem("portfolio-theme")).toBe("light");

    act(() => {
      result.current.setTheme("dark");
    });

    await waitFor(() => {
      expect(result.current.theme).toBe("dark");
      expect(document.documentElement).toHaveClass("dark");
    });

    expect(localStorage.getItem("portfolio-theme")).toBe("dark");
  });
});
