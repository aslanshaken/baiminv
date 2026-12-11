import { Reveal } from "./Reveal";

const steps = [
  "Send the address, size and any rent roll or financials you have.",
  "We review the property and market and ask any questions.",
  "You receive a written LOI with price and terms.",
];

export function Sellers() {
  return (
    <section
      id="sellers"
      className="scroll-mt-[88px] bg-[var(--paper)]"
      aria-labelledby="sellers-heading"
    >
      <div className="container py-16 md:py-24">
        <Reveal className="max-w-[40rem]">
          <p className="eyebrow mb-4">For sellers & brokers</p>
          <h2
            id="sellers-heading"
            className="display text-[clamp(2rem,4.5vw,3.25rem)] text-[var(--text)]"
          >
            Selling a commercial property?
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            Tell us about the building and we will come back with a clear letter of
            intent. No pressure, no endless back-and-forth.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <Reveal key={step} delay={(Math.min(index + 1, 3) as 1 | 2 | 3)} as="li">
              <p className="display text-[2rem] text-[var(--gold)]">{index + 1}</p>
              <p className="mt-3 text-[var(--text-muted)]">{step}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10">
          <a href="#contact" className="btn btn-gold">
            Get Your LOI
          </a>
        </Reveal>
      </div>
    </section>
  );
}
