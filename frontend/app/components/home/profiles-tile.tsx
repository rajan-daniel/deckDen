import { Icon } from "../icons";
import { Tile, TileText } from "./tile";

export function ProfilesTile() {
  return (
    <Tile>
      <TileText
        eyebrow="02 · Profiles"
        title="One link for every game"
        body="Share a single profile at locals instead of a separate account per game. Only decks you mark public show up."
      />
      <div aria-hidden="true" className="mt-auto pt-8">
        <div className="flex h-10 items-center gap-2 rounded-lg border border-line-strong bg-background/60 px-3 font-mono text-[12px]">
          <Icon name="link" className="h-3.5 w-3.5 text-neutral-500" />
          <span className="min-w-0 truncate">
            <span className="text-neutral-500">deck-den.vercel.app/users/</span>
            <span className="text-white">alice</span>
          </span>
          <span className="ml-auto rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-neutral-300">Copy</span>
        </div>
        <p className="mt-3 flex items-center gap-2 font-mono text-[11px] text-neutral-500">
          <Icon name="lock" className="h-3 w-3" />
          Private decks stay private
        </p>
      </div>
    </Tile>
  );
}
