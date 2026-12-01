import type { Check } from "@/lib/deck-rules/legality";
import { Icon } from "../../icons";

export function DeckChecks({ checks }: { checks: Check[] }) {
  const legal = checks.every((check) => check.ok);
  return (
    <div className="card-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="eyebrow">Deck check</p>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-400">
          <span className="dot bg-amber-400" />
          {legal ? "Legal" : "Not legal yet"}
        </span>
      </div>
      <ul className="divide-y divide-line">
        {checks.map((check) => (
          <li key={check.label} className="flex items-center gap-3 px-4 py-2.5 text-[13px]">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-400">
              {check.ok ? <Icon name="check" className="h-3 w-3" strokeWidth={3} /> : <span className="text-[11px] font-bold">!</span>}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-neutral-200">{check.label}</span>
              {!check.ok && check.hint && <span className="block text-[11px] text-amber-400/90">{check.hint}</span>}
            </span>
            <span className="font-mono text-[11px] text-neutral-400">{check.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
