export type Game = {
  name: string;
  slug: string;
  color: string;
  dot: string;
  logo: string;
  cardAspect: string;
};

export const GAMES: Game[] = [
  {
    name: "Yu-Gi-Oh!",
    slug: "yugioh",
    color: "bg-gradient-to-br from-purple-500 to-fuchsia-700",
    dot: "bg-fuchsia-500",
    logo: "/gameLogos/yugioh.png",
    cardAspect: "59 / 86",
  },
  {
    name: "Pokemon",
    slug: "pokemon",
    color: "bg-gradient-to-br from-amber-400 to-orange-600",
    dot: "bg-yellow-400",
    logo: "/gameLogos/pokemon.svg",
    cardAspect: "63 / 88",
  },
];

export function getGameByName(name: string) {
  return GAMES.find((game) => game.name === name);
}

export function getGameBySlug(slug: string) {
  return GAMES.find((game) => game.slug === slug);
}

export function gameDot(gameName: string) {
  return getGameByName(gameName)?.dot ?? "bg-neutral-500";
}

export function cardAspect(gameName?: string) {
  return getGameByName(gameName ?? "")?.cardAspect ?? "63 / 88";
}
