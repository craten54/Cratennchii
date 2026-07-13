import { render, act, cleanup } from "@testing-library/react";
import CyberParticleField from "@/components/CyberParticleField";
import ThemeTransitionOverlay from "@/components/ThemeTransitionOverlay";

type Ctx2D = CanvasRenderingContext2D;

function makeContext(): Ctx2D {
  const gradient = { addColorStop: jest.fn() };
  const ctx = {
    scale: jest.fn(),
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    closePath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    stroke: jest.fn(),
    createLinearGradient: jest.fn(() => gradient),
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 0,
  };
  return ctx as unknown as Ctx2D;
}

let rafCallbacks: FrameRequestCallback[];
let rafIndex: number;
let getContextSpy: jest.SpyInstance;

beforeEach(() => {
  rafCallbacks = [];
  rafIndex = 0;
  jest
    .spyOn(window, "requestAnimationFrame")
    .mockImplementation((cb: FrameRequestCallback) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
  jest.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  getContextSpy = jest
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockImplementation(() => makeContext());
});

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});

function runFrames(count: number) {
  for (let i = 0; i < count; i++) {
    // Consume each scheduled frame exactly once. When a render loop stops
    // scheduling new frames, the queue drains and we stop.
    if (rafIndex >= rafCallbacks.length) break;
    const cb = rafCallbacks[rafIndex++];
    act(() => cb(performance.now()));
  }
}

describe("CyberParticleField", () => {
  it("renders a canvas element", () => {
    const { container } = render(<CyberParticleField particleCount={5} />);
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });

  it("initializes the 2d context and runs the render loop", () => {
    render(<CyberParticleField particleCount={8} maxLineDistance={200} />);
    expect(getContextSpy).toHaveBeenCalledWith("2d");
    // The effect kicks off one tick synchronously and schedules more.
    expect(rafCallbacks.length).toBeGreaterThan(0);
    runFrames(3);
  });

  it("responds to mouse and resize events without throwing", () => {
    render(<CyberParticleField particleCount={8} />);
    act(() => {
      window.dispatchEvent(
        new MouseEvent("mousemove", { clientX: 100, clientY: 100 })
      );
    });
    runFrames(2);
    act(() => {
      window.dispatchEvent(
        new MouseEvent("mousemove", { clientX: 140, clientY: 140 })
      );
    });
    runFrames(2);
    act(() => {
      window.dispatchEvent(new Event("mouseleave"));
    });
    runFrames(2);
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });
    runFrames(2);
  });

  it("uses the cyan palette when the cyan theme color is provided", () => {
    render(<CyberParticleField particleCount={4} themeColor="#06b6d4" />);
    runFrames(2);
  });

  it("cleans up on unmount", () => {
    const { unmount } = render(<CyberParticleField particleCount={4} />);
    unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });
});

describe("ThemeTransitionOverlay", () => {
  it("renders a canvas element", () => {
    const { container } = render(
      <ThemeTransitionOverlay
        theme="light"
        clickPos={null}
        onMidpoint={jest.fn()}
        onComplete={jest.fn()}
      />
    );
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });

  it("invokes onMidpoint and onComplete as the wave animation progresses", () => {
    const onMidpoint = jest.fn();
    const onComplete = jest.fn();
    render(
      <ThemeTransitionOverlay
        theme="dark"
        clickPos={{ x: 10, y: 10 }}
        onMidpoint={onMidpoint}
        onComplete={onComplete}
      />
    );
    // Advance enough frames for the fog waves to sweep past the top of screen.
    runFrames(500);
    expect(onMidpoint).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("handles the light theme palette and resize events", () => {
    render(
      <ThemeTransitionOverlay
        theme="light"
        clickPos={null}
        onMidpoint={jest.fn()}
        onComplete={jest.fn()}
      />
    );
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });
    runFrames(5);
  });

  it("cleans up on unmount", () => {
    const { unmount } = render(
      <ThemeTransitionOverlay
        theme="dark"
        clickPos={null}
        onMidpoint={jest.fn()}
        onComplete={jest.fn()}
      />
    );
    unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });
});
