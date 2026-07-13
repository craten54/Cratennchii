import { render, screen, fireEvent, act, within } from "@testing-library/react";
import Home from "@/app/page";

function typeCommand(command: string) {
  const input = screen.getByPlaceholderText("type 'help'...");
  fireEvent.change(input, { target: { value: command } });
  fireEvent.submit(input.closest("form") as HTMLFormElement);
}

function terminalMessages(): string[] {
  return screen
    .getAllByText(/./, { selector: "span.flex-1" })
    .map((el) => el.textContent ?? "");
}

describe("Home terminal", () => {
  it("renders the hero headline and social links", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Stan Fredheric" })
    ).toBeInTheDocument();
    const github = screen.getAllByRole("link", { name: /GITHUB/i })[0];
    expect(github).toHaveAttribute("href", "https://github.com/craten54");
  });

  it("seeds the terminal with initialization logs", () => {
    render(<Home />);
    expect(
      screen.getByText("System core trace initialized successfully.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Type 'help' to fetch active environment/)
    ).toBeInTheDocument();
  });

  it("prints the command reference for the 'help' command", () => {
    render(<Home />);
    act(() => typeCommand("help"));
    expect(screen.getByText("Available Commands:")).toBeInTheDocument();
    expect(
      screen.getByText(/Retrieve developer bio & profile data/)
    ).toBeInTheDocument();
  });

  it("echoes the typed command back into the log", () => {
    render(<Home />);
    act(() => typeCommand("about"));
    expect(
      screen.getByText("visitor@stan-os:~$ about")
    ).toBeInTheDocument();
    expect(screen.getByText(/STAN FREDHERIC \/\//)).toBeInTheDocument();
  });

  it("reports unknown commands", () => {
    render(<Home />);
    act(() => typeCommand("doesnotexist"));
    expect(
      screen.getByText("Command not found: 'doesnotexist'. Type 'help' for options.")
    ).toBeInTheDocument();
  });

  it("is case-insensitive for command names", () => {
    render(<Home />);
    act(() => typeCommand("HELP"));
    expect(screen.getByText("Available Commands:")).toBeInTheDocument();
  });

  it("ignores empty/whitespace-only input", () => {
    render(<Home />);
    const before = terminalMessages().length;
    act(() => typeCommand("   "));
    expect(terminalMessages().length).toBe(before);
  });

  it("clears prior command output on the 'clear' command", () => {
    render(<Home />);
    act(() => typeCommand("help"));
    expect(screen.getByText("Available Commands:")).toBeInTheDocument();
    act(() => typeCommand("clear"));
    // Prior command output is wiped.
    expect(screen.queryByText("Available Commands:")).not.toBeInTheDocument();
    // The empty-log effect immediately re-seeds the two init lines.
    expect(
      screen.getByText("System core trace initialized successfully.")
    ).toBeInTheDocument();
  });

  it("denies the 'sudo' command", () => {
    render(<Home />);
    act(() => typeCommand("sudo rm -rf /"));
    expect(
      screen.getByText("Permission Denied: Nice try, hacker! 😉")
    ).toBeInTheDocument();
  });

  it("renders neofetch ascii output", () => {
    render(<Home />);
    act(() => typeCommand("neofetch"));
    expect(screen.getByText(/OS: Stan-OS v1.0.4/)).toBeInTheDocument();
  });

  it("dispatches a trigger-theme-toggle event for the 'theme' command", () => {
    const listener = jest.fn();
    window.addEventListener("trigger-theme-toggle", listener);
    render(<Home />);
    act(() => typeCommand("theme"));
    expect(listener).toHaveBeenCalledTimes(1);
    expect(
      screen.getByText("Initiating transition sequence...")
    ).toBeInTheDocument();
    window.removeEventListener("trigger-theme-toggle", listener);
  });

  it("clamps the log history to the most recent 30 entries", () => {
    render(<Home />);
    act(() => {
      for (let i = 0; i < 40; i++) {
        typeCommand("about");
      }
    });
    expect(terminalMessages().length).toBeLessThanOrEqual(30);
  });

  it("formats the visitor telemetry counter with thousands separators", () => {
    render(<Home />);
    expect(screen.getByText(/TLM: 1,024 PKTS/)).toBeInTheDocument();
  });
});

describe("Home gacha command", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  it("runs a full gacha spin and prints a result", () => {
    render(<Home />);
    act(() => typeCommand("gacha"));
    expect(
      screen.getByText(/Inserting credit/)
    ).toBeInTheDocument();
    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(screen.getByText(/RESULT:/)).toBeInTheDocument();
  });

  it("locks concurrent spins while one is in progress", () => {
    render(<Home />);
    act(() => typeCommand("roll"));
    act(() => typeCommand("coin"));
    expect(
      screen.getByText(/PROCESS_LOCKED: Gacha spin is already in progress/)
    ).toBeInTheDocument();
    act(() => {
      jest.advanceTimersByTime(2000);
    });
  });

  it("increments the visitor counter over time", () => {
    render(<Home />);
    act(() => {
      jest.advanceTimersByTime(8000);
    });
    expect(screen.queryByText(/TLM: 1,024 PKTS/)).not.toBeInTheDocument();
    expect(screen.getByText(/TLM: [0-9,]+ PKTS/)).toBeInTheDocument();
  });
});
