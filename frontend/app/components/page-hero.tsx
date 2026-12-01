type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

export function PageHero({ eyebrow, title, subtitle }: Props) {
  return (
    <section className="border-b border-line">
      <div className="container-page max-w-3xl py-14 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 font-display-xl text-[length:clamp(2.25rem,5vw,3.75rem)] leading-[1.02] text-white">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl text-lg text-neutral-400">{subtitle}</p>}
      </div>
    </section>
  );
}
