const ALL_GAMES = [
  {
    name: "Yu-Gi-Oh!",
    slug: "yugioh",
    enabled: true,
    color: "bg-gradient-to-br from-purple-500 to-fuchsia-700",
    logo: "/gameLogos/yugioh.png",
  },
  {
    name: "Pokemon",
    slug: "pokemon",
    enabled: false,
    color: "bg-gradient-to-br from-amber-400 to-orange-600",
    logo: "/gameLogos/pokemon.svg",
  },
  {
    name: "Union Arena",
    slug: "union-arena",
    enabled: true,
    color: "bg-gradient-to-br from-sky-500 to-blue-700",
    logo: "/gameLogos/unionArena.png",
  },
] as const;

export const GAMES: readonly (typeof ALL_GAMES)[number][] = ALL_GAMES.filter((g) => g.enabled);

export const SLUG_TO_GAME: Record<string, string> = Object.fromEntries(
  GAMES.map((g) => [g.slug, g.name])
);

export const GAME_ACCENT: Record<string, string> = Object.fromEntries(
  ALL_GAMES.map((g) => [g.name, g.color])
);

export const GAME_LOGO: Record<string, string> = Object.fromEntries(
  ALL_GAMES.map((g) => [g.name, g.logo])
);

const CARD_ASPECT: Record<string, string> = {
  "Yu-Gi-Oh!": "59 / 86",
};
export const DEFAULT_CARD_ASPECT = "63 / 88";

export function cardAspect(game?: string): string {
  return (game && CARD_ASPECT[game]) || DEFAULT_CARD_ASPECT;
}
