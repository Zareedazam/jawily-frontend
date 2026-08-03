import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bull Hide — Crafted with Integrity",
    template: "%s · Bull Hide",
  },
  description:
    "Bull Hide is a UK-registered leather goods house crafting ethically sourced, CLRI lab-tested wallets, card holders, and keychains in small batches.",
  keywords: [
    "Bull Hide",
    "leather goods",
    "UK leather brand",
    "ethical leather",
    "CLRI tested",
    "full-grain leather",
  ],
  openGraph: {
    title: "Bull Hide — Crafted with Integrity",
    description:
      "Ethical leather goods from a UK-registered house. Small-batch. Laboratory-tested. Built to last.",
    type: "website",
    locale: "en_GB",
    siteName: "Bull Hide",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
