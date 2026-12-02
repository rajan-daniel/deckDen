export function Tile({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`card-surface flex flex-col overflow-hidden p-6 sm:p-7 ${className}`}>{children}</div>;
}

export function TileText({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">{title}</h3>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-neutral-400">{body}</p>
    </div>
  );
}
