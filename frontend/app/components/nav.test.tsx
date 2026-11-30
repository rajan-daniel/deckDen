import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

type TestUser = { id: number; username: string; email: string };
let user: TestUser | null;
let isLoading: boolean;
let pathname: string;

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("@/lib/auth-context", () => ({
  useAuth: () => ({ user, isLoading, logout: vi.fn() }),
}));

import { Nav } from "./nav";

function signIn(username = "alice") {
  user = { id: 1, username, email: `${username}@example.com` };
}

function renderNav() {
  return render(<Nav />);
}

beforeEach(() => {
  user = null;
  isLoading = false;
  pathname = "/";
});

describe("Nav", () => {
  describe("My Profile link", () => {
    it("a signed-in player sees it next to My Decks, linking to /users/<username>", () => {
      signIn("alice");
      renderNav();

      const myDecks = screen.getByRole("link", { name: "My Decks" });
      const myProfile = screen.getByRole("link", { name: "My Profile" });

      expect(myDecks.nextElementSibling).toBe(myProfile);
      expect(myProfile).toHaveAttribute("href", "/users/alice");
    });

    it("a signed-out visitor doesn't see it", () => {
      renderNav();

      expect(screen.getByRole("link", { name: "Log in" })).toBeInTheDocument();
      expect(screen.queryByRole("link", { name: "My Profile" })).toBeNull();
    });

    it("a username with special characters is encoded in the link", () => {
      signIn("a b/c?");
      renderNav();

      expect(screen.getByRole("link", { name: "My Profile" })).toHaveAttribute(
        "href",
        "/users/a%20b%2Fc%3F",
      );
    });
  });
});
