import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-[var(--paper)] pt-[calc(var(--header-h)+2rem)]">
        <div className="container max-w-3xl py-12 md:py-16">
          <p className="eyebrow mb-4">Legal</p>
          <h1 className="display text-[clamp(2.2rem,5vw,3.4rem)] text-[var(--text)]">
            Terms & Conditions
          </h1>
          <p className="mt-4 text-[var(--text-muted)]">
            Last updated: December 11, 2026
          </p>

          <div className="prose-terms mt-10 space-y-8 text-[var(--text-muted)]">
            <section>
              <h2 className="display mb-3 text-2xl text-[var(--text)]">Overview</h2>
              <p>
                This website is operated by Baim Investment Group LLC (“Baim,” “we,”
                “us”). By using this site, you agree to these terms. If you do not
                agree, please do not use the site.
              </p>
            </section>

            <section>
              <h2 className="display mb-3 text-2xl text-[var(--text)]">
                No offer or solicitation
              </h2>
              <p>
                Content on this site is for general informational purposes only. It
                does not constitute an offer to buy or sell securities or real
                property, investment advice, or a commitment to purchase any asset.
                Any LOI or transaction is subject to due diligence, underwriting,
                and written agreement.
              </p>
            </section>

            <section>
              <h2 className="display mb-3 text-2xl text-[var(--text)]">
                Submissions
              </h2>
              <p>
                Property information, rent rolls, and other materials you share with
                us may be used to evaluate a potential acquisition. Please do not
                send confidential information unless you are authorized to do so.
                We are under no obligation to return unsolicited materials.
              </p>
            </section>

            <section>
              <h2 className="display mb-3 text-2xl text-[var(--text)]">
                Accuracy
              </h2>
              <p>
                We aim to keep site content current, but we do not warrant that
                information is complete, accurate, or free of error. Criteria and
                market focus may change without notice.
              </p>
            </section>

            <section>
              <h2 className="display mb-3 text-2xl text-[var(--text)]">Contact</h2>
              <p>
                Questions about these terms:{" "}
                <a
                  href="mailto:info@baiminvestmentgroup.com"
                  className="text-[var(--text)] underline decoration-[var(--gold)] underline-offset-4"
                >
                  info@baiminvestmentgroup.com
                </a>
              </p>
            </section>
          </div>

          <Link href="/#contact" className="btn btn-gold mt-12 inline-flex">
            Back to contact
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
