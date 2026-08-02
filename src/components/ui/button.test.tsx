import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Button } from "./button";

describe("Button", () => {
  it("renders a native button with default styling and click behavior", async () => {
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Open menu</Button>);

    const button = screen.getByRole("button", { name: "Open menu" });

    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveClass("inline-flex", "bg-[hsl(var(--color-accent))]", "h-10");

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders the child element when asChild is enabled and preserves button classes", () => {
    render(
      <Button asChild variant="outline" size="lg">
        <a href="/resume">View resume</a>
      </Button>
    );

    const link = screen.getByRole("link", { name: "View resume" });

    expect(link).toHaveAttribute("href", "/resume");
    expect(link.tagName).toBe("A");
    expect(link).toHaveClass("inline-flex", "border", "border-[hsl(var(--color-border))]", "h-12");
  });

  it("marks disabled buttons as aria-disabled and prevents clicks", async () => {
    const onClick = vi.fn();

    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>
    );

    const button = screen.getByRole("button", { name: "Save" });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveClass("disabled:pointer-events-none", "disabled:opacity-50");

    fireEvent.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders the terracotta variant with terracotta background classes", () => {
    render(<Button variant="terracotta">Hire me</Button>);
    const button = screen.getByRole("button", { name: "Hire me" });
    expect(button).toHaveClass("bg-[hsl(var(--color-terracotta))]");
    expect(button).toHaveClass("hover:bg-[hsl(var(--color-terracotta-hover))]");
  });
});
