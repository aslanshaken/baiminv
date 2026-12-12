import { Reveal } from "./Reveal";

const criteria = [
  {
    title: "Markets",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    body: (
      <>
        <p>
          <strong className="font-medium text-[var(--text)]">East Coast:</strong>{" "}
          New Jersey, Pennsylvania, Maryland, Washington DC, Virginia
        </p>
        <p className="mt-3">
          <strong className="font-medium text-[var(--text)]">Midwest:</strong>{" "}
          Illinois, Ohio, Indiana, Wisconsin, Michigan
        </p>
      </>
    ),
  },
  {
    title: "Property type & size",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M4 20V9.5L12 4l8 5.5V20H4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M10 20v-6h4v6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    body: (
      <>
        <p>Retail, industrial and flex</p>
        <p className="mt-3">A value-add component is required</p>
        <p className="mt-3">
          <strong className="font-medium text-[var(--text)]">10,000 – 150,000 SF</strong>,
          multi-tenant preferred
        </p>
      </>
    ),
  },
  {
    title: "Financials & upside",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M4 16.5 9.2 11l3.3 3.2L20 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M15 7h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    body: (
      <>
        <p>
          <strong className="font-medium text-[var(--text)]">$1M – $10M</strong>, flexible
          based on upside
        </p>
        <p className="mt-3">
          Vacancy of{" "}
          <strong className="font-medium text-[var(--text)]">20 – 40%</strong> preferred
        </p>
        <p className="mt-3">Below-market rents; one national tenant a plus</p>
      </>
    ),
  },
  {
    title: "Location & access",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M3 12h18M6 8l-3 4 3 4M18 8l3 4-3 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12h5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />
      </svg>
    ),
    body: (
      <>
        <p>Easy access to major roads and highways</p>
        <p className="mt-3">Good neighborhood preferred</p>
        <p className="mt-3">
          5-mile radius:{" "}
          <strong className="font-medium text-[var(--text)]">60,000+</strong> population
        </p>
        <p className="mt-3">
          5-mile radius:{" "}
          <strong className="font-medium text-[var(--text)]">$60K+</strong> median household
          income
        </p>
      </>
    ),
  },
];

export function BuyBox() {
  return (
    <section
      id="buy-box"
      className="scroll-mt-[88px] bg-[var(--stone)]"
      aria-labelledby="buybox-heading"
    >
      <div className="container py-14 md:py-24">
        <Reveal className="max-w-[40rem]">
          <p className="eyebrow mb-4">Preferred buy box</p>
          <h2
            id="buybox-heading"
            className="display text-[clamp(1.85rem,4.5vw,3.25rem)] text-[var(--text)]"
          >
            What we are looking for
          </h2>
          <p className="mt-4 text-[0.98rem] text-[var(--text-muted)] md:text-base">
            If your property fits most of these, send it over. We are flexible when
            the upside is there.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-4">
          {criteria.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(Math.min(index + 1, 3) as 1 | 2 | 3) || undefined}
              className="border border-[var(--line)] bg-[var(--paper)] p-5 md:p-8"
            >
              <div className="mb-5 text-[var(--gold)]">{item.icon}</div>
              <h3 className="display mb-4 text-[1.55rem] text-[var(--text)]">
                {item.title}
              </h3>
              <div className="text-[0.98rem] leading-relaxed text-[var(--text-muted)]">
                {item.body}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-3 border border-[var(--line)] bg-[var(--paper)] p-5 md:mt-4 md:p-8">
          <div className="mb-4 text-[var(--gold)] md:mb-5">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
              <path
                d="M4 20V8.5L8 5h8l4 3.5V20H4Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M9 20v-5h6v5M8 10h2M14 10h2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <h3 className="display mb-4 text-[1.4rem] text-[var(--text)] md:text-[1.55rem]">
            Building features
          </h3>
          <ul className="grid gap-3 text-[0.95rem] text-[var(--text-muted)] md:grid-cols-3 md:gap-6 md:text-[0.98rem]">
            <li>One dock per 10,000 SF; dock and drive-in access</li>
            <li>
              16 ft+ clear height (under 20 ft manufacturing, over 20 ft warehousing)
            </li>
            <li>10%+ office space; good column spacing</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
