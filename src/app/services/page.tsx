import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Aerial photography, video, mapping, and inspection services for Denver commercial real estate.",
};

const items = [
  {
    title: "Listing photography",
    body: "High-resolution aerial hero stills for LoopNet, Crexi, OMs, and broker packages. HDR-blended, color-graded, delivered in web + print sizes.",
    includes: ["8–15 edited stills", "Web and print resolutions", "Optional twilight add-on", "48-hour turnaround"],
  },
  {
    title: "Cinematic listing video",
    body: "60–90 second listing reel with cinematic camera moves — orbit, reveal, parallax push. Cut to music, ready for LoopNet, YouTube, LinkedIn.",
    includes: ["4K master + social cuts", "Licensed music", "Property-address title card", "Broker sting on request"],
  },
  {
    title: "Construction progress",
    body: "Recurring monthly or milestone flights documenting a build from ground-break to certificate of occupancy. Great for lender updates and marketing.",
    includes: ["Consistent flight path each visit", "Time-lapse assembly available", "Shared Dropbox archive"],
  },
  {
    title: "Site mapping & orthomosaic",
    body: "Geo-referenced 2D orthomosaic maps and topographic outputs for site planning, due diligence, and progress reports.",
    includes: ["GeoTIFF + PDF output", "Volume calculations", "GCP capture on request"],
  },
  {
    title: "Roof & facade inspection",
    body: "High-resolution close-range inspection imagery. Safer, faster, and cheaper than a lift for pre-purchase walk-throughs and insurance reports.",
    includes: ["Full roof coverage", "Facade elevations", "Annotated defect report available"],
  },
  {
    title: "3D models & photogrammetry",
    body: "Photogrammetric 3D models for presentations, planning applications, and pitch decks.",
    includes: ["Interactive web viewer", "OBJ / FBX exports", "CAD-compatible outputs"],
  },
];

export default function Services() {
  return (
    <div className="container-x py-24">
      <p className="small-caps text-accent">Services</p>
      <h1 className="h-display mt-4 text-5xl md:text-6xl">Everything from a listing hero to a full site map.</h1>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {items.map((it) => (
          <article key={it.title} className="rounded-lg border border-border/60 p-8">
            <h2 className="h-display text-2xl">{it.title}</h2>
            <p className="mt-4 text-muted">{it.body}</p>
            <ul className="mt-6 space-y-2 text-sm text-muted">
              {it.includes.map((li) => (
                <li key={li} className="flex gap-3">
                  <span className="text-accent">·</span>
                  <span>{li}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
