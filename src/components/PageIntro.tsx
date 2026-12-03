/** Title block at the top of inner pages. */
export function PageIntro({
  title,
  children,
  band,
}: {
  title: string;
  children?: React.ReactNode;
  /** Optional colour band (a service's fan-deck colour). */
  band?: { chip: string; ink: string };
}) {
  return (
    <section
      style={band ? { backgroundColor: band.chip, color: band.ink } : undefined}
      className={band ? "" : "border-b border-putz"}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-12 pb-12 md:pt-20 md:pb-16">
        <h1 className="display text-[clamp(2.5rem,10.5vw,3.75rem)] md:text-8xl lg:text-9xl hyphens-auto break-words">{title}</h1>
        {children && (
          <div className="mt-6 measure text-lg md:text-xl opacity-90">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
