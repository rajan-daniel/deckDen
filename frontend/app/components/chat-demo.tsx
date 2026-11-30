import { Icon } from "./icons";

const QUESTION = "Which decks do I have in DeckDen?";
const ANSWER =
  "You have two decks. Dark Magician Control is a Yu-Gi-Oh! deck with 40 cards. Bleach Aggro is a Union Arena deck with 50 cards. Want the card list for either?";
const FOLLOW_UPS = ["Dark Magician Control", "Bleach Aggro"];

export function ChatDemo() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-xl rounded-[1.75rem] border border-neutral-800 bg-[#101014] p-5 text-left shadow-2xl shadow-black/60 sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
          <Icon name="spark" className="h-4 w-4" />
        </span>
        <span className="text-sm font-bold text-white">Claude</span>
        <span className="rounded-full border border-neutral-700 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
          Example
        </span>
        <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 sm:inline">
          MCP · read-only
        </span>
      </div>

      <p className="ml-auto mt-4 w-fit max-w-[85%] rounded-2xl rounded-br-md bg-neutral-800 px-4 py-2.5 text-sm font-medium text-white">
        {QUESTION}
      </p>

      <p className="mt-4 inline-flex h-8 items-center gap-2 rounded-full border border-brand-dk bg-[#1b1115] px-3 text-xs font-semibold text-[#f4b9c1]">
        <Icon name="check" className="h-3.5 w-3.5 text-brand-hi" strokeWidth={3} />
        list_my_decks · read-only
        <span className="text-[#f4b9c1]/70">· 2 decks</span>
      </p>

      <p className="mt-3 text-sm leading-relaxed text-neutral-200">{ANSWER}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {FOLLOW_UPS.map((name) => (
          <span
            key={name}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 px-3 py-1.5 text-xs font-semibold text-neutral-200"
          >
            {name}
            <Icon name="arrow" className="h-3 w-3 text-brand-hi" strokeWidth={2.5} />
          </span>
        ))}
      </div>

      <div className="mt-4 flex h-11 items-center gap-3 rounded-full border border-neutral-800 bg-neutral-900 pl-4 pr-1.5">
        <span className="flex-1 text-sm text-neutral-500">Message Claude…</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-neutral-500">
          <Icon name="arrow" className="h-4 w-4 -rotate-90" strokeWidth={2.5} />
        </span>
      </div>
    </div>
  );
}
