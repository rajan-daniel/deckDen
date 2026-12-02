import { rulesFor, type GameRules } from "./deck-rules";
import type { Deck, DeckCard } from "./use-deck";

export type DeckSectionData = {
  title: string;
  cards: DeckCard[];
  groups: { group: string; cards: DeckCard[] }[];
};

export function splitDeck(cards: DeckCard[]) {
  return {
    main: cards.filter((card) => card.category !== "Extra Deck"),
    extra: cards.filter((card) => card.category === "Extra Deck"),
  };
}

function groupCards(cards: DeckCard[], types: Record<string, string>, rules: GameRules) {
  const groups = new Map<string, DeckCard[]>();
  for (const card of cards) {
    const group = rules.groupOf(types[card.external_card_id ?? ""]);
    groups.set(group, [...(groups.get(group) ?? []), card]);
  }
  return rules.groups.filter((group) => groups.has(group)).map((group) => ({ group, cards: groups.get(group) ?? [] }));
}

export function buildSections(deck: Deck, types: Record<string, string>): DeckSectionData[] {
  const rules = rulesFor(deck.game);
  const { main, extra } = splitDeck(deck.cards);

  if (!rules.extra) {
    return [{ title: "Deck", cards: deck.cards, groups: deck.cards.length ? [{ group: "Cards", cards: deck.cards }] : [] }];
  }

  return [
    { title: "Main deck", cards: main, groups: groupCards(main, types, rules) },
    { title: "Extra deck", cards: extra, groups: extra.length ? [{ group: "Extra", cards: extra }] : [] },
  ];
}
