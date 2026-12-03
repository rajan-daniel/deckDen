export type SearchResult = {
  name: string;
  externalId: string;
  imageUrl: string;
  type?: string;
};

type YugiohCard = {
  id: number;
  name: string;
  type?: string;
  card_images?: { image_url_small?: string }[];
};

type PokemonCard = {
  id: string;
  name: string;
  image?: string;
};

const YGOPRODECK = "https://db.ygoprodeck.com/api/v7/cardinfo.php";
const TCGDEX = "https://api.tcgdex.net/v2/en/cards";

async function searchYugioh(query: string): Promise<SearchResult[]> {
  const res = await fetch(`${YGOPRODECK}?fname=${encodeURIComponent(query)}`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.data ?? []).slice(0, 50).map((card: YugiohCard) => ({
    name: card.name,
    externalId: String(card.id),
    imageUrl: card.card_images?.[0]?.image_url_small ?? "",
    type: card.type,
  }));
}

async function searchPokemon(query: string): Promise<SearchResult[]> {
  const res = await fetch(`${TCGDEX}?name=${encodeURIComponent(query)}`);
  if (!res.ok) return [];
  const cards: PokemonCard[] = await res.json();
  return cards
    .filter((card) => card.image)
    .slice(0, 50)
    .map((card) => ({
      name: card.name,
      externalId: card.id,
      imageUrl: `${card.image}/low.webp`,
    }));
}

async function searchUnionArena(query: string): Promise<SearchResult[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/card-search/union-arena?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("Union Arena card search failed");
  return res.json();
}

export function searchCards(game: string, query: string): Promise<SearchResult[]> {
  if (game === "Yu-Gi-Oh!") return searchYugioh(query);
  if (game === "Union Arena") return searchUnionArena(query);
  if (game === "Pokemon") return searchPokemon(query);
  return Promise.resolve([]);
}

export async function fetchYugiohTypes(ids: string[]): Promise<Record<string, string>> {
  if (ids.length === 0) return {};
  const res = await fetch(`${YGOPRODECK}?id=${ids.join(",")}`);
  if (!res.ok) return {};
  const data = await res.json();
  return Object.fromEntries((data.data ?? []).map((card: YugiohCard) => [String(card.id), card.type ?? ""]));
}

export function largeImage(url: string | null) {
  return url ? url.replace("/cards_small/", "/cards/").replace("/low.webp", "/high.webp") : url;
}
