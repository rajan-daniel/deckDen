import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { NormalizedCard } from "@/lib/card-apis";

const searchFn = vi.fn();

vi.mock("@/lib/card-apis", () => ({
  getCardSearchFn: () => (query: string) => searchFn(query),
}));

import { CardSearch } from "./card-search";

const levi: NormalizedCard = { name: "Levi", externalId: "UE-1", imageUrl: "/levi.png" };
const erwin: NormalizedCard = { name: "Erwin Smith", externalId: "UE-2", imageUrl: "/erwin.png" };

function type(value: string) {
  fireEvent.change(screen.getByPlaceholderText("Search for a card..."), { target: { value } });
}

describe("CardSearch loading states", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    searchFn.mockReset();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows placeholder tiles the moment a search starts, so the tray never goes blank", () => {
    searchFn.mockReturnValue(new Promise(() => {}));
    const { container } = render(<CardSearch game="Union Arena" onSelectCard={vi.fn()} />);

    type("levi");

    expect(screen.getByRole("status")).toHaveTextContent("Searching...");
    const tiles = container.querySelectorAll<HTMLElement>(".tray .skeleton");
    expect(tiles).toHaveLength(12);
    expect(tiles[0].style.aspectRatio).toBe("63 / 88");
    const tray = container.querySelector(".tray-body")!;
    expect(tray).toHaveClass("grid", "grid-cols-4");
    expect(tray).toHaveAttribute("aria-busy", "true");
  });

  it("swaps the placeholders for results, and each result reserves its card's shape until its art loads", async () => {
    let resolve!: (cards: NormalizedCard[]) => void;
    searchFn.mockReturnValue(new Promise<NormalizedCard[]>((r) => (resolve = r)));
    const { container } = render(<CardSearch game="Union Arena" onSelectCard={vi.fn()} />);

    type("levi");
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(searchFn).toHaveBeenCalledWith("levi");
    expect(container.querySelectorAll(".tray .skeleton")).toHaveLength(12);

    await act(async () => {
      resolve([levi, erwin]);
    });

    expect(screen.queryByRole("status")).toBeNull();
    const art = screen.getByAltText("Levi");
    expect(art).toHaveAttribute("data-state", "loading");
    const frames = container.querySelectorAll<HTMLElement>(".tray .card-image");
    expect(frames).toHaveLength(2);
    expect(frames[0].style.aspectRatio).toBe("63 / 88");

    fireEvent.load(art);
    expect(art).toHaveAttribute("data-state", "loaded");
  });

  it("uses Yu-Gi-Oh!'s narrower card shape for its placeholders", () => {
    searchFn.mockReturnValue(new Promise(() => {}));
    const { container } = render(<CardSearch game="Yu-Gi-Oh!" onSelectCard={vi.fn()} />);

    type("dark");

    expect(container.querySelector<HTMLElement>(".tray .skeleton")!.style.aspectRatio).toBe("59 / 86");
  });

  it("shows no placeholders until there is something to search for", () => {
    const { container } = render(<CardSearch game="Union Arena" onSelectCard={vi.fn()} />);

    type("l");

    expect(container.querySelectorAll(".tray .skeleton")).toHaveLength(0);
    expect(screen.getByText("Search for a card to add it to your deck.")).toBeInTheDocument();
  });

  it("falls back to a message, not a grid of placeholders, when the search fails", async () => {
    searchFn.mockRejectedValue(new Error("network"));
    const { container } = render(<CardSearch game="Union Arena" onSelectCard={vi.fn()} />);

    type("levi");
    await act(async () => {
      vi.advanceTimersByTime(400);
    });

    expect(container.querySelectorAll(".tray .skeleton")).toHaveLength(0);
    expect(screen.getByText(/Couldn't reach the card database/)).toBeInTheDocument();
  });
});
