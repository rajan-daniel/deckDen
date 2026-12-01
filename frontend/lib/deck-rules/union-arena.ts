import type { GameRules } from "./types";

export const unionArenaRules: GameRules = {
  copyLimit: 4,
  main: { min: 50, max: 50 },
  extra: null,
  groups: ["Cards"],
  groupOf: () => "Cards",
  goesToExtraDeck: () => false,
};
