import { Icon } from "../icons";

const QUESTION = "Which decks do I have in DeckDen?";
const ANSWER =
  "You have two decks. Dark Magician Control is a Yu-Gi-Oh! deck with 40 cards. Bleach Aggro is a Union Arena deck with 50 cards. Want the card list for either?";
const FOLLOW_UPS = ["Dark Magician Control", "Bleach Aggro"];

export function ChatDemo() {
  return (
    <div aria-hidden="true" className="w-full rounded-xl border border-line bg-background/70 p-4 text-left">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand text-white">
          <Icon name="spark" className="h-3.5 w-3.5" />
        </span>
        <span className="text-[13px] font-semibold text-white">Claude</span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">Example · MCP</span>
      </div>

      <p className="ml-auto mt-4 w-fit max-w-[85%] rounded-xl rounded-br-sm bg-white/[0.07] px-3 py-2 text-[13px] text-white">
        {QUESTION}
      </p>

      <p className="mt-3 inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-white/[0.03] px-2 font-mono text-[11px] text-neutral-300">
        <Icon name="check" className="h-3 w-3 text-amber-400" strokeWidth={3} />
        list_my_decks
        <span className="text-neutral-500">· read-only · 2 decks</span>
      </p>

      <p className="mt-3 text-[13px] leading-relaxed text-neutral-300">{ANSWER}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {FOLLOW_UPS.map((name) => (
          <span
            key={name}
            className="inline-flex items-center gap-1 rounded-md border border-line-strong px-2 py-1 text-[12px] text-neutral-200"
          >
            {name}
            <Icon name="arrow" className="h-3 w-3 text-neutral-500" strokeWidth={2.5} />
          </span>
        ))}
      </div>
    </div>
  );
}
