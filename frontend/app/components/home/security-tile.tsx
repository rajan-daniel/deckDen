import { Icon, type IconName } from "../icons";
import { Tile } from "./tile";

const SAFETY: { icon: IconName; title: string; body: string }[] = [
  { icon: "key", title: "Passkey sign-in", body: "Use your fingerprint, face or PIN next to your password." },
  { icon: "lock", title: "Hashed passwords", body: "Reset links are single-use and expire in 30 minutes." },
  { icon: "eye", title: "Read-only AI access", body: "Assistant tokens can look at your decks, never change them." },
  { icon: "trash", title: "Delete any time", body: "Your decks, passkeys and tokens go with your account." },
];

export function SecurityTile() {
  return (
    <Tile className="lg:col-span-3">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xs">
          <p className="eyebrow">05 · Security</p>
          <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Built to keep your account safe</h3>
        </div>
        <ul className="grid flex-1 gap-6 sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-4">
          {SAFETY.map((item) => (
            <li key={item.title}>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-white/[0.03] text-neutral-200">
                <Icon name={item.icon} className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <p className="mt-3 text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-neutral-400">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Tile>
  );
}
