import { About } from "@/components/About";
import { BuyBox } from "@/components/BuyBox";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Investors } from "@/components/Investors";
import { Sellers } from "@/components/Sellers";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <BuyBox />
        <Sellers />
        <Investors />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
