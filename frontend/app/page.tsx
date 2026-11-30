import Link from "next/link";
import { ChatDemo } from "@/app/components/chat-demo";
import { HeroCtas } from "@/app/components/hero-ctas";
import { Icon, type IconName } from "@/app/components/icons";

const MCP_GUIDE = "https://github.com/rajan-daniel/deckDen/blob/main/mcp-server/README.md";

const SAFETY: { icon: IconName; title: string; body: string }[] = [
  { icon: "key", title: "Sign in with a passkey", body: "Use your fingerprint, face or PIN next to your password." },
  { icon: "lock", title: "Passwords stay hashed", body: "Reset links are single-use and expire in 30 minutes." },
  { icon: "eye", title: "AI access is read-only", body: "Assistant tokens can look at your decks, never change them." },
  { icon: "trash", title: "Delete any time", body: "Remove your account and your decks, passkeys and tokens go with it." },
];

const darkButton =
  "inline-flex items-center justify-center rounded-full bg-[#0f0b0c] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-black";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="bg-brand px-4 py-2.5 text-center text-sm font-medium text-white">
        <span className="font-extrabold">New:</span> connect Claude Desktop to your decks with a read-only access token.{" "}
        <a href="#ai" className="whitespace-nowrap font-bold underline underline-offset-2">
          Learn more
        </a>
      </div>

      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#101014] to-background">
        <div className="brush-bg absolute -right-[22%] -top-[4%] -z-10 aspect-[1280/880] w-[120%] rotate-[8deg] opacity-80" />
        <div className="absolute inset-0 -z-10 bg-background/35" />
        <div className="halftone absolute left-0 top-8 -z-10 h-[30rem] w-[34rem] opacity-[0.28]" />

        <div className="mx-auto max-w-5xl px-6 pb-24 pt-16 text-center sm:pb-32 sm:pt-24">
          <span className="badge-accent">TCG deck tracker</span>
          <h1 className="mt-6 font-display-xl text-[length:clamp(2rem,8.4vw,6.2rem)] uppercase leading-[1] text-white">
            Every Deck,
            <br />
            Every Game<span className="text-brand-hi">.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-neutral-200 sm:text-xl">
            Build, share and browse decklists across Yu-Gi-Oh!, Union Arena and more. One account, one public profile,
            every game you play.
          </p>
          <HeroCtas />
        </div>
      </section>

      <section className="bg-gradient-to-b from-background to-[#14090c]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center lg:py-28">
          <p className="text-4xl font-medium text-brand-hi sm:text-5xl">Intuitive deck tools</p>
          <h2 className="mt-3 text-4xl font-medium leading-[1.15] text-white sm:text-5xl">
            Search any card and build your list, seamlessly
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-neutral-200">
            Live search for Yu-Gi-Oh! and Union Arena, with one-tap controls to add or remove copies.
          </p>
          <Link href="/decks/new" className="btn-primary mt-8 px-7 py-3.5 text-base">
            Create a deck
          </Link>
          <p className="mt-12 text-xs text-neutral-500">
            Card search pulls live from each game&apos;s card database. Card art belongs to its publisher.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-r from-[#7d1626] to-brand">
        <div className="halftone absolute left-0 top-4 h-[36rem] w-[40rem] opacity-20" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center lg:py-28">
          <h2 className="text-5xl font-medium leading-[1.1] text-white sm:text-6xl">One account, every game</h2>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-[#ffe9ec]">
            Yu-Gi-Oh! and Union Arena are live today. Pokémon is on its way back. Every deck sits under one name and
            one public profile.
          </p>
          <Link href="/decks" className={`${darkButton} mt-8`}>
            Browse decks
          </Link>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#050506] via-[#17141a] to-[#3a2a31]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center lg:py-28">
          <span className="badge-accent">Profiles</span>
          <h2 className="mt-5 text-4xl font-medium leading-[1.15] text-white sm:text-5xl">
            One profile for every game you play
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-neutral-200">
            Share a single link at locals instead of a separate account per game. Only the decks you mark public show
            up.
          </p>
          <Link href="/signup" className="btn-primary mt-8 px-7 py-3.5 text-base">
            Create your profile
          </Link>
          <p className="mt-12 text-xs text-neutral-500">Private decks stay private. You choose per deck.</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#140c0e]">
        <div className="halftone absolute inset-0 opacity-[0.05]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center lg:py-28">
          <h2 className="mx-auto max-w-xl text-4xl font-medium leading-[1.15] text-white sm:text-5xl">
            Built to keep your account safe
          </h2>
          <ul className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY.map((item) => (
              <li key={item.title} className="flex flex-col items-center">
                <span className="flex h-28 w-28 items-center justify-center rounded-full border border-brand/70 bg-brand/10 text-white">
                  <Icon name={item.icon} className="h-12 w-12" strokeWidth={1.2} />
                </span>
                <p className="mt-6 text-xl font-bold text-white">{item.title}</p>
                <p className="mt-2 max-w-[16rem] text-[15px] leading-relaxed text-neutral-400">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ai" className="relative isolate overflow-hidden bg-brand">
        <div className="brush-bg absolute -left-[12%] -top-[20%] -z-10 aspect-[1280/880] w-[90%] rotate-[6deg] opacity-40" />
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:py-28">
          <h2 className="text-4xl font-medium leading-[1.1] text-white sm:text-6xl">
            Bring your decks to
            <br />
            your AI assistant
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#ffe9ec]">
            Connect Claude Desktop to the DeckDen MCP server running on your own computer. Then ask about your decks in
            plain words, with a read-only token.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Link href="/account" className={darkButton}>
              Create an access token
            </Link>
            <a
              href={MCP_GUIDE}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-semibold text-white underline underline-offset-4"
            >
              Setup guide
            </a>
          </div>
          <div className="mt-14">
            <ChatDemo />
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink">
        <div className="brush-bg absolute -right-[10%] -top-[40%] -z-10 aspect-[1280/880] w-[80%] rotate-[14deg] opacity-50" />
        <div className="mx-auto max-w-4xl px-6 py-28 text-center">
          <h2 className="font-display-xl text-[length:clamp(1.8rem,8vw,5rem)] uppercase leading-none text-white">
            Join the den<span className="text-brand-hi">.</span>
          </h2>
          <p className="mt-6 text-xl text-neutral-200">Free to start. Bring every deck you play.</p>
          <HeroCtas single />
        </div>
      </section>
    </div>
  );
}
