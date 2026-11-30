import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

type TestUser = { id: number; username: string; email: string };
let user: TestUser | null;
let isLoading: boolean;
let pathname: string;

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
}));
vi.mock("@/lib/auth-context", () => ({
  useAuth: () => ({ user, isLoading }),
}));

import { MobileTabBar } from "./mobile-tab-bar";

function signIn(username = "alice") {
  user = { id: 1, username, email: `${username}@example.com` };
}

function renderTabBar() {
  return render(<MobileTabBar />);
}

function tabs() {
  return within(screen.getByRole("navigation", { name: "Main" })).getAllByRole("link");
}

beforeEach(() => {
  user = null;
  isLoading = false;
  pathname = "/";
});

describe("MobileTabBar", () => {
  it("shows four tabs when signed in", () => {
    signIn();
    renderTabBar();

    expect(tabs()).toHaveLength(4);
  });

  it("shows three tabs when signed out", () => {
    renderTabBar();

    expect(tabs()).toHaveLength(3);
  });

  describe("My Profile tab", () => {
    it("a signed-in player has one, linking to /users/<username>", () => {
      signIn("alice");
      renderTabBar();

      expect(screen.getByRole("link", { name: "My Profile" })).toHaveAttribute("href", "/users/alice");
    });

    it("a username with special characters is encoded in its link", () => {
      signIn("a b/c?");
      renderTabBar();

      expect(screen.getByRole("link", { name: "My Profile" })).toHaveAttribute(
        "href",
        "/users/a%20b%2Fc%3F",
      );
    });

    it("a signed-out visitor doesn't have one", () => {
      renderTabBar();

      expect(screen.getByRole("link", { name: "Log in" })).toBeInTheDocument();
      expect(screen.queryByRole("link", { name: "My Profile" })).toBeNull();
    });
  });

  it('marks only the active tab with aria-current="page"', () => {
    signIn();
    pathname = "/decks/mine";
    renderTabBar();

    expect(screen.getByRole("link", { name: "My Decks" })).toHaveAttribute("aria-current", "page");
    expect(tabs().filter((tab) => tab.hasAttribute("aria-current"))).toHaveLength(1);
  });
});
