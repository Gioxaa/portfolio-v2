import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Navbar } from "./navbar";

describe("Navbar", () => {
  it("renders the floating pill nav container", () => {
    render(<Navbar />);
    expect(screen.getByTestId("nav-pill")).toBeInTheDocument();
  });
});
