import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CopyLinkButton } from "./copy-link-button";

const writeText = vi.fn();
const unhandled = vi.fn();

function blockClipboard() {
  writeText.mockRejectedValue(new DOMException("Write permission denied.", "NotAllowedError"));
}

async function clickCopy() {
  render(<CopyLinkButton />);
  await act(async () => {
    fireEvent.click(screen.getByRole("button"));
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  unhandled.mockReset();
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  window.history.pushState({}, "", "/users/alice");
});

afterEach(() => {
  vi.useRealTimers();
  process.off("unhandledRejection", unhandled);
});

describe("CopyLinkButton", () => {
  it("copies the page address and shows Copied", async () => {
    await clickCopy();

    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/users/alice`);
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });

  it("goes back to its normal label after two seconds", async () => {
    await clickCopy();

    act(() => {
      vi.advanceTimersByTime(1999);
    });
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole("button", { name: "Copy profile link" })).toBeInTheDocument();
  });

  it("stays as it was when the clipboard is blocked", async () => {
    vi.useRealTimers();
    process.on("unhandledRejection", unhandled);

    blockClipboard();
    await clickCopy();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(unhandled).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Copy profile link" })).toBeInTheDocument();
    expect(screen.queryByText("Copied")).toBeNull();
  });
});
