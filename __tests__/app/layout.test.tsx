import { render } from "@testing-library/react";
import RootLayout, { metadata } from "@/app/layout";

// usePathname is used by ThemeWrapper, which the layout renders.
jest.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("RootLayout", () => {
  it("exposes portfolio metadata", () => {
    expect(metadata.title).toMatch(/STAN FREDHERIC/);
    expect(typeof metadata.description).toBe("string");
  });

  it("renders its children inside the app shell", () => {
    const { getByText } = render(
      <RootLayout>
        <main>nested route content</main>
      </RootLayout>
    );
    expect(getByText("nested route content")).toBeInTheDocument();
  });
});
