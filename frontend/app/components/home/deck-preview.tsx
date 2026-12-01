import { cardArt } from "./card-art";

const PREVIEW_CARDS = [
  { id: 46986414, qty: 3 },
  { id: 38033121, qty: 2 },
  { id: 44095762, qty: 2 },
  { id: 83764718, qty: 1 },
  { id: 55144522, qty: 1 },
  { id: 98502113, qty: 1 },
];

const STATS = [
  ["Main", "9"],
  ["Extra", "1"],
  ["Total", "10"],
];

export function DeckPreview() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-black/60">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="dot bg-neutral-700" />
            <span className="dot bg-neutral-700" />
            <span className="dot bg-neutral-700" />
          </span>
          <span className="ml-2 truncate font-mono text-[11px] text-neutral-500">deckden / alice / dark-magician-control</span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-semibold tracking-[-0.02em] text-white">Dark Magician Control</p>
              <p className="mt-0.5 text-[13px] text-neutral-400">Spellcaster control built around Dark Magician.</p>
            </div>
            <span className="badge-accent shrink-0">Public</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="badge">
              <span className="dot bg-fuchsia-500" />
              Yu-Gi-Oh!
            </span>
            <span className="badge">Competitive</span>
            <span className="badge">10 cards</span>
          </div>
          <div className="mt-5 grid grid-cols-6 gap-2">
            {PREVIEW_CARDS.map((card) => (
              <div key={card.id} className="relative overflow-hidden rounded-md ring-1 ring-line" style={{ aspectRatio: "59 / 86" }}>
                <img src={cardArt(card.id)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                {card.qty > 1 && (
                  <span className="absolute bottom-1 left-1 rounded bg-black/75 px-1 font-mono text-[10px] font-semibold text-white">
                    ×{card.qty}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 divide-x divide-line rounded-xl border border-line font-mono text-[11px]">
            {STATS.map(([label, value]) => (
              <div key={label} className="px-3 py-2">
                <p className="uppercase tracking-[0.1em] text-neutral-500">{label}</p>
                <p className="mt-0.5 text-sm text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
