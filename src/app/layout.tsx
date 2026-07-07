import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://denverdronephotographers.com"),
  title: {
    default: "Denver Drone Photographers — Aerial photography for Denver CRE",
    template: "%s · Denver Drone Photographers",
  },
  description:
    "FAA Part 107 aerial photography and video for Denver commercial real estate. Listing-ready deliverables, fast turnaround, insured.",
  openGraph: {
    title: "Denver Drone Photographers",
    description:
      "Aerial photography and video for Denver commercial real estate.",
    url: "https://denverdronephotographers.com",
    siteName: "Denver Drone Photographers",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-sans">
        <JsonLd />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
