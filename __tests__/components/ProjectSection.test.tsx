import { render, screen, within } from "@testing-library/react";
import ProjectSection from "@/components/ProjectSection";

describe("ProjectSection", () => {
  it("renders the page header", () => {
    render(<ProjectSection />);
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(
      screen.getByText("Projects that I created or maintaining.")
    ).toBeInTheDocument();
  });

  it("renders year headings in reverse chronological order", () => {
    render(<ProjectSection />);
    const yearHeadings = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(yearHeadings).toEqual(["2026", "2025", "2024"]);
  });

  it("renders known project titles", () => {
    render(<ProjectSection />);
    expect(
      screen.getByRole("heading", { name: /Expense Tracker/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /K-Means Color Picker/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Panganesia/ })
    ).toBeInTheDocument();
  });

  it("renders github projects as external links with security rel attributes", () => {
    render(<ProjectSection />);
    const link = screen
      .getByRole("heading", { name: /K-Means Color Picker/ })
      .closest("a") as HTMLAnchorElement;
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/craten54/Kmeans-color-picker"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("falls back to '#' with no target/rel when a project has no github url", () => {
    render(<ProjectSection />);
    const link = screen
      .getByRole("heading", { name: /Tetris Game/ })
      .closest("a") as HTMLAnchorElement;
    expect(link).toHaveAttribute("href", "#");
    expect(link).not.toHaveAttribute("target");
    expect(link).not.toHaveAttribute("rel");
  });

  it("renders a status badge only for projects with a status", () => {
    render(<ProjectSection />);
    const heading = screen.getByRole("heading", {
      name: /Youtube-timestamp-extension/,
    });
    expect(within(heading).getByText("onprogress")).toBeInTheDocument();
  });

  it("renders tech pills for a project", () => {
    render(<ProjectSection />);
    const link = screen
      .getByRole("heading", { name: /K-Means Color Picker/ })
      .closest("a") as HTMLElement;
    for (const tech of ["Python", "K-Means", "OpenCV", "NumPy"]) {
      expect(within(link).getByText(tech)).toBeInTheDocument();
    }
  });
});
