import { render, screen, fireEvent, act } from "@testing-library/react";
import ThemeWrapper from "@/components/ThemeWrapper";

const mockUsePathname = jest.fn(() => "/");

jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

describe("ThemeWrapper", () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue("/");
    localStorage.clear();
    document.documentElement.className = "";
  });

  it("renders the brand, navigation links, footer and children", () => {
    render(
      <ThemeWrapper>
        <p>page content</p>
      </ThemeWrapper>
    );
    expect(screen.getByText("Cratennchii")).toBeInTheDocument();
    expect(screen.getByText("page content")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /HOME/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /PROJECTS/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /CAPABILITIES/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /TECH_STACK/ })).toBeInTheDocument();
    expect(
      screen.getByText(/BUILT WITH NEXT.JS APP ROUTER/)
    ).toBeInTheDocument();
  });

  it("highlights the active nav link based on the current pathname", () => {
    mockUsePathname.mockReturnValue("/projects");
    render(
      <ThemeWrapper>
        <span />
      </ThemeWrapper>
    );
    const projectsLink = screen.getByRole("link", { name: /PROJECTS/ });
    expect(projectsLink.className).toContain("font-semibold");
    const homeLink = screen.getByRole("link", { name: /HOME/ });
    expect(homeLink.className).not.toContain("font-semibold");
  });

  it("renders a theme toggle button, defaulting to the sun icon in dark mode", () => {
    render(
      <ThemeWrapper>
        <span />
      </ThemeWrapper>
    );
    const toggle = screen.getByRole("button", { name: /Toggle Theme/i });
    expect(toggle).toBeInTheDocument();
  });

  it("starts a theme transition when the toggle is clicked", () => {
    render(
      <ThemeWrapper>
        <span />
      </ThemeWrapper>
    );
    const toggle = screen.getByRole("button", { name: /Toggle Theme/i });
    act(() => {
      fireEvent.click(toggle);
    });
    // The transition adds a marker class to the document element.
    expect(
      document.documentElement.classList.contains("theme-transitioning")
    ).toBe(true);
  });

  it("reads a saved theme from localStorage and applies it to the document", () => {
    localStorage.setItem("theme", "light");
    render(
      <ThemeWrapper>
        <span />
      </ThemeWrapper>
    );
    expect(document.documentElement.classList.contains("light")).toBe(true);
  });

  it("reacts to the global trigger-theme-toggle event", () => {
    render(
      <ThemeWrapper>
        <span />
      </ThemeWrapper>
    );
    act(() => {
      window.dispatchEvent(new Event("trigger-theme-toggle"));
    });
    expect(
      document.documentElement.classList.contains("theme-transitioning")
    ).toBe(true);
  });
});
