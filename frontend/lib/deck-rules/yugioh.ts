import { fetchYugiohTypes } from "@/lib/card-apis";
import type { GameRules } from "./types";

export const yugiohRules: GameRules = {
  copyLimit: 3,
  main: { min: 40, max: 60 },
  extra: { max: 15 },
  groups: ["Monsters", "Spells", "Traps", "Cards"],

  groupOf(type) {
    if (!type) return "Cards";
    if (type.includes("Spell")) return "Spells";
    if (type.includes("Trap")) return "Traps";
    return "Monsters";
  },

  goesToExtraDeck(type) {
    return !!type && /Fusion|Synchro|XYZ|Link/.test(type);
  },

  fetchTypes: fetchYugiohTypes,
};
