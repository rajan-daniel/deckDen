import { pokemonRules } from "./pokemon";
import type { GameRules } from "./types";
import { unionArenaRules } from "./union-arena";
import { yugiohRules } from "./yugioh";

export type { GameRules };

const RULES: Record<string, GameRules> = {
  "Yu-Gi-Oh!": yugiohRules,
  "Union Arena": unionArenaRules,
  Pokemon: pokemonRules,
};

const fallbackRules: GameRules = {
  copyLimit: 4,
  main: { min: 0, max: 999 },
  extra: null,
  groups: ["Cards"],
  groupOf: () => "Cards",
  goesToExtraDeck: () => false,
};

export function rulesFor(game: string): GameRules {
  return RULES[game] ?? fallbackRules;
}

export function sizeLabel(min: number, max: number) {
  return min === max || min === 0 ? String(max) : `${min}–${max}`;
}
