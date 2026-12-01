import { AiTile } from "@/app/components/home/ai-tile";
import { DeckToolsTile } from "@/app/components/home/deck-tools-tile";
import { GamesTile } from "@/app/components/home/games-tile";
import { Hero } from "@/app/components/home/hero";
import { JoinPanel } from "@/app/components/home/join-panel";
import { ProfilesTile } from "@/app/components/home/profiles-tile";
import { SecurityTile } from "@/app/components/home/security-tile";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Hero />

      <section className="container-page py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">What you get</p>
          <h2 className="mt-3 text-[length:clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] text-white">
            Everything a multi-game player needs, nothing they don&apos;t.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <DeckToolsTile />
          <ProfilesTile />
          <GamesTile />
          <AiTile />
          <SecurityTile />
        </div>
      </section>

      <JoinPanel />
    </div>
  );
}
