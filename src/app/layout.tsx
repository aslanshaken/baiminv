import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Baim Investment Group",
    template: "%s · Baim Investment Group",
  },
  description:
    "We acquire value-add commercial real estate — retail, industrial and flex properties with room to grow. Move quickly. Close with certainty.",
  metadataBase: new URL("https://baiminvestmentgroup.com"),
  openGraph: {
    title: "Baim Investment Group",
    description:
      "Hands-on buyers of value-add commercial real estate across the East Coast and Midwest.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
