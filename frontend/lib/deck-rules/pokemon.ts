import type { GameRules } from "./types";

export const pokemonRules: GameRules = {
  copyLimit: 4,
  main: { min: 60, max: 60 },
  extra: null,
  groups: ["Cards"],
  groupOf: () => "Cards",
  goesToExtraDeck: () => false,
};
