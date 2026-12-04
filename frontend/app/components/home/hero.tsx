import { Icon } from "../icons";
import { DeckPreview } from "./deck-preview";
import { HeroCtas } from "./hero-ctas";

const HIGHLIGHTS = [
  ["games live", "02"],
  ["sign-in", "passkeys"],
  ["ai access", "read-only"],
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div aria-hidden className="brush-bg absolute -right-[16%] -top-[18%] -z-10 aspect-[1280/880] w-[78%] rotate-[8deg] opacity-70" />
      <div className="container-page grid items-center gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
        <div>
          <a
            href="#ai"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] py-1 pl-1 pr-3 text-[13px] text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <span className="rounded-full bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
              New
            </span>
            Connect Claude to your decks
            <Icon name="arrow" className="h-3 w-3" strokeWidth={2.5} />
          </a>
          <h1 className="mt-6 font-display-xl text-[length:clamp(2.75rem,6.4vw,5.25rem)] leading-[0.95] text-white">
            One deck tracker,
            <br />
            multiple games<span className="text-brand-hi">.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-400">
            Build, share and browse Yu-Gi-Oh! and Pokémon decklists, with more games on the way. One account, one public profile,
            every game you play.
          </p>
          <HeroCtas />
          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px]">
            {HIGHLIGHTS.map(([label, value]) => (
              <div key={label} className="flex items-baseline gap-2">
                <dt className="uppercase tracking-[0.1em] text-neutral-500">{label}</dt>
                <dd className="text-neutral-200">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <DeckPreview />
      </div>
    </section>
  );
}
