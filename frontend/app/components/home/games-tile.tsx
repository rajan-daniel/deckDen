import { Icon } from "../icons";
import { Tile, TileText } from "./tile";

const GAME_STATUS = [
  { name: "Yu-Gi-Oh!", logo: "/gameLogos/yugioh.png", status: "Live", live: true },
  { name: "Union Arena", logo: "/gameLogos/unionArena.png", status: "Paused", live: false },
  { name: "Pokémon", logo: "/gameLogos/pokemon.svg", status: "Live", live: true },
];

export function GamesTile() {
  return (
    <Tile>
      <TileText eyebrow="03 · Games" title="One account, every game" body="Every deck sits under one name and one public profile." />
      <ul className="mt-auto divide-y divide-line pt-6">
        {GAME_STATUS.map((game) => (
          <li key={game.name} className="flex items-center gap-3 py-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] ring-1 ring-line">
              {game.logo ? (
                <img src={game.logo} alt="" className="h-5 w-5 object-contain" />
              ) : (
                <Icon name="cards" className="h-4 w-4 text-neutral-500" />
              )}
            </span>
            <span className="text-sm text-neutral-200">{game.name}</span>
            <span
              className={`ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] ${game.live ? "text-amber-400" : "text-neutral-500"}`}
            >
              <span className={`dot ${game.live ? "bg-amber-400" : "bg-neutral-600"}`} />
              {game.status}
            </span>
          </li>
        ))}
      </ul>
    </Tile>
  );
}
