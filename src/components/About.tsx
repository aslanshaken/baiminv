import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="bg-[var(--paper)]" aria-labelledby="about-heading">
      <div className="container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">Who we are</p>
            <h2
              id="about-heading"
              className="display max-w-[18ch] text-[clamp(1.85rem,4.5vw,3.25rem)] text-[var(--text)] md:max-w-[14ch]"
            >
              A hands-on buyer for properties others pass on
            </h2>
          </Reveal>

          <Reveal delay={1} className="relative lg:pl-10">
            <div className="absolute left-0 top-1 hidden h-[calc(100%-0.5rem)] w-px bg-[var(--gold)] lg:block" />
            <p className="eyebrow mb-4">Our mission</p>
            <p className="display mb-6 text-[clamp(1.35rem,2.5vw,1.85rem)] leading-snug text-[var(--text)]">
              Identify underperforming assets, unlock hidden value and execute
              strategic improvements for long-term success.
            </p>
            <p className="max-w-[38rem] text-[var(--text-muted)]">
              Baim Investment Group is always looking for value-add commercial
              properties, through broker relationships and directly, off-market,
              with owners.
            </p>
            <a href="#contact" className="btn btn-gold mt-8">
              Get Your LOI
            </a>
          </Reveal>
        </div>

        <Reveal className="mt-16 border-t border-[var(--line)] pt-12 md:mt-20 md:pt-14">
          <p className="mx-auto max-w-[46rem] text-center text-[1.05rem] leading-relaxed text-[var(--text-muted)] md:text-[1.15rem]">
            We look for buildings with vacancy, below-market rents or deferred
            upkeep, then lease them up, raise rents to market and improve them
            for the tenants and the neighborhood. Owners get a straightforward
            process and a buyer who knows what to do with the building.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
