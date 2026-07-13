import { render, screen, within } from "@testing-library/react";
import ExperienceSection from "@/components/ExperienceSection";

describe("ExperienceSection", () => {
  it("renders the page header and timeline label", () => {
    render(<ExperienceSection />);
    expect(
      screen.getByRole("heading", { name: "Capabilities" })
    ).toBeInTheDocument();
    expect(screen.getByText("// CAPABILITIES TIMELINE")).toBeInTheDocument();
  });

  it("renders year headings in reverse chronological order", () => {
    render(<ExperienceSection />);
    const yearHeadings = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(yearHeadings).toEqual(["2026", "2025", "2024"]);
  });

  it("renders the recurring CyLab profile item across multiple years", () => {
    render(<ExperienceSection />);
    const cylabHeadings = screen.getAllByRole("heading", {
      name: /CyLab Academy Training Profile/,
    });
    // 2024, 2025, and 2026 each include the CyLab item.
    expect(cylabHeadings).toHaveLength(3);
  });

  it("renders items with a link as external anchors with security rel", () => {
    render(<ExperienceSection />);
    const link = screen
      .getAllByRole("heading", { name: /CyLab Academy Training Profile/ })[0]
      .closest("a") as HTMLAnchorElement;
    expect(link).toHaveAttribute(
      "href",
      "https://learn.cylabacademy.org/profile"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link.className).toContain("cursor-pointer");
  });

  it("renders items without a link as non-interactive anchors", () => {
    render(<ExperienceSection />);
    const link = screen
      .getByRole("heading", { name: /Capture The Flag/ })
      .closest("a") as HTMLAnchorElement;
    expect(link).toHaveAttribute("href", "#");
    expect(link).not.toHaveAttribute("target");
    expect(link.className).toContain("cursor-default");
  });

  it("renders a status badge only for the in-progress 2026 CyLab item", () => {
    render(<ExperienceSection />);
    expect(screen.getByText("onprogress")).toBeInTheDocument();
  });

  it("renders tags for an item", () => {
    render(<ExperienceSection />);
    const link = screen
      .getAllByRole("heading", { name: /Community Moderation & Management/ })[0]
      .closest("a") as HTMLElement;
    for (const tag of ["Moderation", "Community Management", "Rules Enforcement"]) {
      expect(within(link).getByText(tag)).toBeInTheDocument();
    }
  });
});
