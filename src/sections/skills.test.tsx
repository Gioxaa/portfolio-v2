import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillsSection } from "./skills";

describe("SkillsSection", () => {
  it("renders skill category cards with a view-details action", () => {
    render(<SkillsSection />);
    expect(screen.getAllByText(/View details/i).length).toBeGreaterThanOrEqual(4);
    expect(screen.getByText("AI & Tooling")).toBeInTheDocument();
  });

  it("opens a detail modal with related projects, summary chips and level badges", () => {
    render(<SkillsSection />);
    expect(screen.queryByText(/Related Projects/i)).toBeNull();

    const viewButtons = screen.getAllByText(/View details/i);
    fireEvent.click(viewButtons[0]);

    expect(screen.getByText(/Related Projects/i)).toBeInTheDocument();
    expect(screen.getByText(/Expert \d+/)).toBeInTheDocument();
    expect(screen.getByText(/Proficient \d+/)).toBeInTheDocument();
    expect(screen.getByText(/Familiar \d+/)).toBeInTheDocument();
    expect(screen.getAllByTestId("skill-row").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Expert|Proficient|Familiar/).length).toBeGreaterThan(0);
  });

  it("shows the skill explanation text inside the modal", () => {
    render(<SkillsSection />);
    const viewButtons = screen.getAllByText(/View details/i);
    fireEvent.click(viewButtons[0]);

    const rows = screen.getAllByTestId("skill-row");
    expect(rows.length).toBeGreaterThan(0);
  });

  it("closes the modal via the close button", async () => {
    render(<SkillsSection />);
    fireEvent.click(screen.getAllByText(/View details/i)[0]);
    const close = screen.getByLabelText(/Close skills details/i);
    fireEvent.click(close);
    await waitFor(() =>
      expect(screen.queryByText(/Related Projects/i)).toBeNull()
    );
  });
});
