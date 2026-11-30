export type Game = {
  name: string;
  slug: string;
  color: string;
  logo: string;
  cardAspect: string;
};

export const GAMES: Game[] = [
  {
    name: "Yu-Gi-Oh!",
    slug: "yugioh",
    color: "bg-gradient-to-br from-purple-500 to-fuchsia-700",
    logo: "/gameLogos/yugioh.png",
    cardAspect: "59 / 86",
  },
  {
    name: "Union Arena",
    slug: "union-arena",
    color: "bg-gradient-to-br from-sky-500 to-blue-700",
    logo: "/gameLogos/unionArena.png",
    cardAspect: "63 / 88",
  },
];

export function getGameByName(name: string) {
  return GAMES.find((game) => game.name === name);
}

export function getGameBySlug(slug: string) {
  return GAMES.find((game) => game.slug === slug);
}

export function cardAspect(gameName?: string) {
  return getGameByName(gameName ?? "")?.cardAspect ?? "63 / 88";
}
