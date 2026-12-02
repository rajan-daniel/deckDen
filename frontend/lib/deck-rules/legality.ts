import type { DeckCard } from "@/lib/use-deck";
import { rulesFor, sizeLabel } from "./index";

export type Check = { label: string; value: string; ok: boolean; hint?: string };

function total(cards: DeckCard[]) {
  return cards.reduce((sum, card) => sum + card.quantity, 0);
}

export function checkLegality(game: string, cards: DeckCard[]): Check[] {
  const rules = rulesFor(game);
  const mainCount = total(cards.filter((card) => card.category !== "Extra Deck"));
  const extraCount = total(cards.filter((card) => card.category === "Extra Deck"));

  const copies = new Map<string, number>();
  for (const card of cards) {
    const key = card.external_card_id ?? card.card_name;
    copies.set(key, (copies.get(key) ?? 0) + card.quantity);
  }
  const cardsOverLimit = [...copies.values()].filter((count) => count > rules.copyLimit).length;

  const checks: Check[] = [
    {
      label: rules.extra ? "Main deck" : "Deck size",
      value: `${mainCount} / ${sizeLabel(rules.main.min, rules.main.max)}`,
      ok: mainCount >= rules.main.min && mainCount <= rules.main.max,
      hint: mainCount < rules.main.min ? `${rules.main.min - mainCount} more needed` : `${mainCount - rules.main.max} too many`,
    },
  ];

  if (rules.extra) {
    checks.push({
      label: "Extra deck",
      value: `${extraCount} / ${rules.extra.max}`,
      ok: extraCount <= rules.extra.max,
      hint: `${extraCount - rules.extra.max} too many`,
    });
  }

  checks.push({
    label: "Copy limit",
    value: `max ${rules.copyLimit}`,
    ok: cardsOverLimit === 0,
    hint: `${cardsOverLimit} ${cardsOverLimit === 1 ? "card" : "cards"} over the limit`,
  });

  return checks;
}
