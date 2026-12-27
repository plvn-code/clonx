import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { getRates } from "@/lib/rates";
import { RatesProvider } from "@/lib/useRates";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";
import Effects from "@/components/Effects";
import "./globals.css";

const sans = localFont({ src: "../fonts/google-sans-latin.woff2", weight: "400 700", variable: "--f-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "clonx — anonymous crypto swap, no KYC", template: "%s · clonx" },
  description: "Swap crypto to crypto anonymously. No sign-up, no KYC, no fiat. Fixed or floating rate, flat 1% fee, 30+ coins including Monero.",
  openGraph: { title: "clonx — anonymous crypto swap", description: "Crypto-to-crypto only. No account, no KYC, flat 1% fee.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#09090b", width: "device-width", initialScale: 1 };

export const revalidate = 60;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const rates = await getRates();
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Starfield />
        <RatesProvider initial={rates}>
          <Header />
          <main>{children}</main>
          <Footer />
        </RatesProvider>
        <Effects />
      </body>
    </html>
  );
}
