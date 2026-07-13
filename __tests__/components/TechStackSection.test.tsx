import { render, screen } from "@testing-library/react";
import TechStackSection from "@/components/TechStackSection";

describe("TechStackSection", () => {
  it("renders the section heading and index label", () => {
    render(<TechStackSection />);
    expect(
      screen.getByRole("heading", { name: /Weaponry & Stack/i })
    ).toBeInTheDocument();
    expect(screen.getByText("// CORE TECHNOLOGICAL INDEX")).toBeInTheDocument();
  });

  it("renders every tech item with its name and description", () => {
    render(<TechStackSection />);
    const expectedNames = [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HTML5 Canvas",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Prisma ORM",
      "Linux (Debian/Ubuntu)",
      "Nmap & SQLmap",
      "Git & GitHub",
      "OSINT Techniques",
    ];
    for (const name of expectedNames) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
    expect(
      screen.getByText(/App Router, Server Actions/i)
    ).toBeInTheDocument();
  });

  it("applies category-specific color classes to each badge", () => {
    render(<TechStackSection />);
    // Frontend badge -> emerald
    const frontendBadge = screen.getAllByText("Frontend")[0];
    expect(frontendBadge.className).toContain("emerald");
    // Backend badge -> cyan
    const backendBadge = screen.getAllByText("Backend")[0];
    expect(backendBadge.className).toContain("cyan");
    // Security & Tools badge -> amber (default branch)
    const securityBadge = screen.getAllByText("Security & Tools")[0];
    expect(securityBadge.className).toContain("amber");
  });

  it("renders the expected number of badges per category", () => {
    render(<TechStackSection />);
    expect(screen.getAllByText("Frontend")).toHaveLength(5);
    expect(screen.getAllByText("Backend")).toHaveLength(4);
    expect(screen.getAllByText("Security & Tools")).toHaveLength(4);
  });
});
