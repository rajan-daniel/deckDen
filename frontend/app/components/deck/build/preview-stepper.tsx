type Props = {
  copies: number;
  limit: number;
  canRemove: boolean;
  canAdd: boolean;
  onRemove: () => void;
  onAdd: () => void;
};

export function PreviewStepper({ copies, limit, canRemove, canAdd, onRemove, onAdd }: Props) {
  return (
    <div className="mt-3 flex items-center justify-between gap-3">
      <span className="font-mono text-[11px] text-neutral-500">
        in deck {copies} / {limit}
      </span>
      <div className="flex items-center gap-1">
        <button type="button" aria-label="Remove a copy" disabled={!canRemove} onClick={onRemove} className="btn-secondary btn-sm h-8 w-8 px-0 font-mono">
          −
        </button>
        <button type="button" aria-label="Add a copy" disabled={!canAdd} onClick={onAdd} className="btn-secondary btn-sm h-8 w-8 px-0 font-mono">
          +
        </button>
      </div>
    </div>
  );
}
