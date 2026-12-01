export function tabClass(active: boolean) {
  const base =
    "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[13px] font-medium transition-colors";
  return active ? `${base} bg-white/[0.09] text-white` : `${base} text-neutral-400 hover:text-white`;
}
