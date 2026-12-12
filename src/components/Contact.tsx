import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";

const details = [
  { label: "Managing Partner", value: "Serik Baimoldayev" },
  {
    label: "Direct",
    value: "(202) 455-8765",
    href: "tel:+12024558765",
  },
  {
    label: "Office",
    value: "855-713-9620",
    href: "tel:+18557139620",
  },
  {
    label: "Email",
    value: "info@baiminvestmentgroup.com",
    href: "mailto:info@baiminvestmentgroup.com",
  },
  {
    label: "Address",
    value: "220 9th St, Second Floor\nJersey City, NJ 07302",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-[88px] bg-[var(--paper)]"
      aria-labelledby="contact-heading"
    >
      <div className="container py-14 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">Contact us</p>
            <h2
              id="contact-heading"
              className="display text-[clamp(1.85rem,4.5vw,3.25rem)] text-[var(--text)]"
            >
              Tell us about your property
            </h2>
            <p className="mt-4 text-[0.98rem] text-[var(--text-muted)] md:text-base">
              Share the basics and we will follow up, usually within one business
              day.
            </p>

            <dl className="mt-8 space-y-5 md:mt-10 md:space-y-6">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--gold)]">
                    {item.label}
                  </dt>
                  <dd className="mt-2 whitespace-pre-line text-[var(--text)]">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="underline decoration-[var(--gold)] decoration-1 underline-offset-4 transition-colors hover:text-[var(--gold-deep)]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
