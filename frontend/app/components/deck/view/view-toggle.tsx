import { tabClass } from "../../tab-class";

export type DeckView = "visual" | "list";

export function ViewToggle({ view, onChange }: { view: DeckView; onChange: (view: DeckView) => void }) {
  return (
    <div role="tablist" aria-label="Deck view" className="flex gap-1 rounded-[10px] border border-line bg-white/[0.02] p-1">
      <button role="tab" aria-selected={view === "visual"} onClick={() => onChange("visual")} className={tabClass(view === "visual")}>
        Visual
      </button>
      <button role="tab" aria-selected={view === "list"} onClick={() => onChange("list")} className={tabClass(view === "list")}>
        List
      </button>
    </div>
  );
}
