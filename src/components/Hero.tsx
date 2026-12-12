import { Towers } from "./Towers";

const stats = [
  { value: "$1M – $10M", label: "Deal size" },
  { value: "10K – 150K SF", label: "Building size" },
  { value: "Retail · Industrial · Flex", label: "Property types" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 70% 40%, rgba(201,164,92,0.16), transparent 60%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(201,164,92,0.08), transparent 55%), linear-gradient(180deg, #0a0a0b 0%, #121214 55%, #0a0a0b 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="container relative pt-[calc(var(--header-h)+1.75rem)] pb-0 md:pt-[calc(var(--header-h)+4rem)]">
        <div className="grid items-end gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="relative z-10 pb-6 md:pb-14">
            <p className="eyebrow mb-4 animate-fade-up md:mb-5">
              Baim Investment Group
            </p>
            <h1 className="display mb-5 max-w-[16ch] text-[clamp(2.35rem,8vw,4.75rem)] text-white animate-fade-up-d1 md:mb-6 md:max-w-[11ch]">
              We acquire value-add commercial real estate
            </h1>
            <p className="mb-7 max-w-[34rem] text-[1rem] leading-relaxed text-white/72 animate-fade-up-d2 md:mb-9 md:text-[1.05rem]">
              Retail, industrial and flex properties with room to grow. We work
              with brokers and directly with owners, move quickly, and close
              with certainty.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row animate-fade-up-d3">
              <a href="#contact" className="btn btn-gold">
                Get Your LOI
              </a>
              <a href="#buy-box" className="btn btn-ghost">
                See our buy box
              </a>
            </div>
          </div>

          {/* Compact skyline under CTAs on mobile; full graphic on desktop */}
          <div className="relative z-10 mx-auto -mt-2 w-full max-w-[170px] sm:max-w-[230px] lg:mt-0 lg:max-w-none lg:justify-self-end">
            <Towers className="hero-towers mx-auto h-auto w-full max-w-[480px] animate-fade-rise drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]" />
          </div>
        </div>

        <div className="relative z-10 mt-4 grid border-t border-white/10 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-white/10 px-0 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:py-8 last:sm:border-r-0 first:sm:pl-0 last:sm:pr-0"
            >
              <p className="display text-[clamp(1.35rem,3.4vw,1.85rem)] text-[var(--gold-bright)]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm text-white/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
