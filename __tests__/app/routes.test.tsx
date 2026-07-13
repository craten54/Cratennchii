import { render, screen } from "@testing-library/react";
import ProjectsPage from "@/app/projects/page";
import TechStackPage from "@/app/techstack/page";
import CapabilitiesPage from "@/app/capabilities/page";

describe("Route pages", () => {
  it("projects page renders breadcrumb and the projects section", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("link", { name: /HOME/ })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText("PROJECTS")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Projects" })
    ).toBeInTheDocument();
  });

  it("tech stack page renders breadcrumb and the tech stack section", () => {
    render(<TechStackPage />);
    expect(screen.getByText("TECH STACK")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Weaponry & Stack/i })
    ).toBeInTheDocument();
  });

  it("capabilities page renders breadcrumb and the capabilities section", () => {
    render(<CapabilitiesPage />);
    expect(screen.getByText("CAPABILITIES")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Capabilities" })
    ).toBeInTheDocument();
  });
});
