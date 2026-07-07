import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for aerial photography, video, and mapping for Denver CRE listings.",
};

const tiers = [
  {
    name: "Hero",
    price: "$450",
    tag: "Single listing",
    body: "Aerial hero stills for one property. LoopNet and OM-ready.",
    includes: [
      "8 edited high-res stills",
      "Web + print resolutions",
      "48-hour delivery",
      "Free reshoot if weather-cancelled",
    ],
  },
  {
    name: "Listing",
    price: "$950",
    tag: "Most popular",
    body: "Stills plus a 60–90 second listing reel — everything a broker needs.",
    includes: [
      "12 edited stills",
      "60–90s cinematic video",
      "Social cuts (vertical + square)",
      "Licensed music",
      "48-hour delivery",
    ],
    featured: true,
  },
  {
    name: "Signature",
    price: "$1,850",
    tag: "Marquee listings",
    body: "Full marketing kit — the version we recommend for Class A and trophy assets.",
    includes: [
      "20 edited stills incl. twilight",
      "90–120s cinematic video",
      "360° aerial panorama",
      "Property PDF one-sheet",
      "Priority scheduling",
    ],
  },
];

export default function Pricing() {
  return (
    <div className="container-x py-24">
      <p className="small-caps text-accent">Pricing</p>
      <h1 className="h-display mt-4 text-5xl md:text-6xl">Three packages. No surprises.</h1>
      <p className="mt-6 max-w-xl text-muted">
        Sample pricing for standard Denver metro properties. Larger sites,
        recurring construction shoots, and mapping work are quoted separately.
      </p>

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`rounded-lg border p-8 ${
              t.featured ? "border-accent bg-accent/[0.03]" : "border-border/60"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <h2 className="h-display text-2xl">{t.name}</h2>
              <span className="small-caps text-xs text-muted">{t.tag}</span>
            </div>
            <div className="h-display mt-6 text-4xl">{t.price}</div>
            <p className="mt-4 text-sm text-muted">{t.body}</p>
            <ul className="mt-6 space-y-2 text-sm text-muted">
              {t.includes.map((li) => (
                <li key={li} className="flex gap-3">
                  <span className="text-accent">·</span>
                  <span>{li}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/book"
              className={`mt-8 block rounded-full px-6 py-3 text-center text-sm font-medium ${
                t.featured
                  ? "bg-accent text-bg hover:bg-accent/90"
                  : "border border-border text-fg hover:border-fg"
              }`}
            >
              Book {t.name}
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-12 text-sm text-muted">
        Prices shown are indicative starting points and subject to scope, travel,
        and site conditions. All shoots include Part 107 compliance, LAANC
        authorization where applicable, and insurance.
      </p>
    </div>
  );
}
