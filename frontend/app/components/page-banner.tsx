type Props = {
  tag: string;
  title: string;
  subtitle?: string;
  avatar?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
};

export function PageBanner({ tag, title, subtitle, avatar, actions, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden className="brush-bg absolute -right-[14%] -top-[70%] -z-10 aspect-[1280/880] w-[72%] rotate-[6deg] opacity-60" />
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-14">
        <div className="min-w-0">
          <p className="eyebrow">{tag}</p>
          <div className="mt-3 flex items-center gap-4">
            {avatar}
            <h1 className="font-display-xl text-[length:clamp(2rem,4.5vw,3.25rem)] leading-[1.02] text-white">{title}</h1>
          </div>
          {subtitle && <p className="mt-3 max-w-2xl text-base text-neutral-400 sm:text-lg">{subtitle}</p>}
          {children && <div className="mt-5 flex flex-wrap items-center gap-1.5">{children}</div>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </section>
  );
}
