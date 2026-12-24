import type { Metadata } from "next";
import { DM_Serif_Display, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-next" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans-next" });

export const metadata: Metadata = { title: "BidWriter: The AI response engine for B2B teams", description: "BidWriter analyzes RFPs, drafts answers from approved evidence and rates its confidence, so B2B teams submit more bids with less risk." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body style={{ fontFamily: "var(--font-sans-next), system-ui, sans-serif" }}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
