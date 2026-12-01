import { HeroCtas } from "./hero-ctas";

export function JoinPanel() {
  return (
    <section className="container-page pb-24">
      <div className="relative isolate overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 text-center sm:py-20">
        <div aria-hidden className="brush-bg absolute -right-[10%] -top-[60%] -z-10 aspect-[1280/880] w-[70%] rotate-[14deg] opacity-40" />
        <h2 className="font-display-xl text-[length:clamp(2.25rem,5vw,3.75rem)] leading-none text-white">
          Join the den<span className="text-brand-hi">.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-neutral-400">Free to start. Bring every deck you play.</p>
        <HeroCtas single centered />
      </div>
    </section>
  );
}
