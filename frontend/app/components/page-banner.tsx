type Props = {
  tag: string;
  title: string;
  subtitle?: string;
  avatar?: React.ReactNode;
  children?: React.ReactNode;
};

export function PageBanner({ tag, title, subtitle, avatar, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-neutral-800 bg-[#0e0e12]">
      <div className="brush-bg absolute -right-[14%] -top-[70%] -z-10 aspect-[1280/880] w-[72%] rotate-[6deg] opacity-80" />
      <div className="halftone absolute right-0 top-0 -z-10 h-full w-[42rem] opacity-20" />
      <div className="absolute inset-0 -z-10 bg-background/45" />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="mono-tag">{tag}</p>
        <div className="mt-3 flex items-center gap-4">
          {avatar}
          <h1 className="font-display-xl text-4xl leading-[1.05] text-white sm:text-6xl">{title}</h1>
        </div>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-neutral-200">{subtitle}</p>}
        {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
