import Link from "next/link";
import { GAMES } from "@/lib/games";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/decks", label: "Browse decks" },
      { href: "/decks/new", label: "Create a deck" },
      { href: "/decks/mine", label: "My decks" },
    ],
  },
  {
    title: "Games",
    links: GAMES.map((game) => ({ href: `/decks/browse/${game.slug}`, label: game.name })),
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Log in" },
      { href: "/signup", label: "Sign up" },
      { href: "/account", label: "AI assistants" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-page grid grid-cols-2 gap-10 py-12 sm:grid-cols-4 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
        <div className="col-span-2 sm:col-span-4 lg:col-span-1">
          <Link href="/" className="flex w-fit items-center gap-2">
            <img src="/logo.svg" alt="" className="h-6 w-6" />
            <span className="text-[15px] font-semibold tracking-[-0.03em] text-white">DeckDen</span>
          </Link>
          <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-neutral-500">
            One account, one public profile, every deck you build across every game you play.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="footer-heading">{column.title}</p>
            <ul className="flex flex-col gap-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-3xl text-[11px] leading-relaxed text-neutral-600">
            &copy; {year} DeckDen. All card names and artwork belong to game publishers. ©2020 Studio Dice/SHUEISHA, TV
            TOKYO, KONAMI ©Konami Digital Entertainment © Pokémon. © 1995–2026 Nintendo/Creatures Inc./GAME FREAK inc. TM,
            ® Nintendo, Creatures, GAME FREAK. ©BANDAI @2021 TCGdex
          </p>
          <a
            href="https://github.com/rajan-daniel/deckDen"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-[11px] text-neutral-500 transition-colors hover:text-white"
          >
            github / deckDen
          </a>
        </div>
      </div>
    </footer>
  );
}
