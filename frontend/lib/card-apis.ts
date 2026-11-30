export type SearchResult = {
  name: string;
  externalId: string;
  imageUrl: string;
};

type YugiohCard = {
  id: number;
  name: string;
  card_images?: { image_url_small?: string }[];
};

async function searchYugioh(query: string): Promise<SearchResult[]> {
  const res = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=${encodeURIComponent(query)}`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.data ?? []).slice(0, 50).map((card: YugiohCard) => ({
    name: card.name,
    externalId: String(card.id),
    imageUrl: card.card_images?.[0]?.image_url_small ?? "",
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
  return Promise.resolve([]);
}
