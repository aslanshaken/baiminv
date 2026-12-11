import { Reveal } from "./Reveal";

export function Investors() {
  return (
    <section
      id="investors"
      className="scroll-mt-[88px] bg-[var(--ink)] text-white"
      aria-labelledby="investors-heading"
    >
      <div className="container py-16 md:py-24">
        <Reveal className="max-w-[42rem]">
          <p className="eyebrow mb-4">For investors</p>
          <h2
            id="investors-heading"
            className="display text-[clamp(2rem,4.5vw,3.25rem)] text-white"
          >
            Seeking returns from real assets?
          </h2>
          <p className="mt-5 text-white/70">
            We partner with investors on select value-add acquisitions, where the
            plan is to lease up, raise rents to market and create value through
            hands-on management.
          </p>
          <p className="mt-4 text-white/55">
            Reach out to Investor Relations to hear about current and upcoming
            opportunities.
          </p>
          <a href="#contact" className="btn btn-ghost mt-8">
            Talk to Investor Relations
          </a>
        </Reveal>
      </div>
    </section>
  );
}
