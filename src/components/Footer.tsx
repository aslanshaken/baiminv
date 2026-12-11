import Image from "next/image";
import Link from "next/link";

const explore = [
  { href: "#buy-box", label: "Buy Box" },
  { href: "#sellers", label: "Sellers & Brokers" },
  { href: "#investors", label: "For Investors" },
  { href: "#contact", label: "Contact Us" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-white">
      <div className="container py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-8">
          <div>
            <Image
              src="/logo.png"
              alt="Baim Investment Group"
              width={220}
              height={48}
              className="h-12 w-auto"
            />
          </div>

          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a href="tel:+12024558765" className="hover:text-[var(--gold-bright)]">
                  (202) 455-8765
                </a>
              </li>
              <li>
                <a href="tel:+18557139620" className="hover:text-[var(--gold-bright)]">
                  855-713-9620
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@baiminvestmentgroup.com"
                  className="hover:text-[var(--gold-bright)]"
                >
                  info@baiminvestmentgroup.com
                </a>
              </li>
              <li className="pt-1 leading-relaxed">
                220 9th St, Second Floor,
                <br />
                Jersey City, NJ 07302
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2 text-sm text-white/75">
              {explore.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[var(--gold-bright)]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Baim Investment Group LLC. All rights reserved.</p>
          <Link href="/terms" className="hover:text-[var(--gold-bright)]">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
