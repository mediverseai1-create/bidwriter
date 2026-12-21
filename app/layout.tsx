import type { Metadata } from "next";
import { DM_Serif_Display, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-next" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans-next" });

export const metadata: Metadata = { title: "BidWriter — AI proposal and RFP software", description: "AI-assisted RFP and proposal responses built for the people who write them." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body style={{ fontFamily: "var(--font-sans-next), system-ui, sans-serif" }}>
        <div className="bg-paper text-center text-[13px] py-2 text-ink">[New] BidWriter now connects to Claude &amp; ChatGPT. <a className="underline" href="#">Learn more</a></div>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
