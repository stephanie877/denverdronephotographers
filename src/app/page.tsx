import Link from "next/link";

const services = [
  { title: "Listing photography", body: "Hero stills that make brokers look sharp on LoopNet and Crexi." },
  { title: "Cinematic video", body: "60–90 second listing reels that hold a buyer's attention past the pan." },
  { title: "Construction progress", body: "Recurring flights that document a build from ground-break to CO." },
  { title: "Site & orthomosaic", body: "Measurable, geo-referenced maps for site planning and reports." },
  { title: "Roof & facade inspection", body: "High-res inspection imagery without a lift or scaffolding." },
  { title: "3D models", body: "Photogrammetry outputs for planning, marketing, and pitch decks." },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-x py-24 md:py-36">
          <p className="small-caps text-accent">Denver · Front Range · CRE</p>
          <h1 className="h-display mt-6 text-5xl leading-[0.95] md:text-7xl">
            Aerial imagery that<br />
            <span className="italic text-muted">closes commercial deals.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted">
            FAA Part 107 certified. Fully insured. Listing-ready deliverables
            for Denver brokers, property managers, developers, and GCs.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/book"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg hover:bg-accent/90"
            >
              Book a shoot
            </Link>
            <Link
              href="/work"
              className="rounded-full border border-border px-6 py-3 text-sm text-fg hover:border-fg"
            >
              See the work
            </Link>
          </div>
        </div>
      </section>

      <section className="container-x border-t border-border/60 py-20">
        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="small-caps text-accent">What we shoot</p>
            <h2 className="h-display mt-4 text-3xl md:text-4xl">
              Built for commercial real estate.
            </h2>
            <p className="mt-6 text-muted">
              We only shoot CRE. That means we know what LoopNet needs, what a
              broker will and won't use, and how to keep a listing photograph
              from looking like a wedding.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="rounded-lg border border-border/60 p-6">
                <h3 className="h-display text-xl">{s.title}</h3>
                <p className="mt-3 text-sm text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 py-20">
        <div className="container-x grid gap-10 md:grid-cols-3">
          <Metric label="Part 107" value="Certified" />
          <Metric label="Insured" value="COI on request" />
          <Metric label="Turnaround" value="48 hours" />
        </div>
      </section>

      <section className="container-x border-t border-border/60 py-20">
        <div className="max-w-2xl">
          <p className="small-caps text-accent">Free listing shot</p>
          <h2 className="h-display mt-4 text-3xl md:text-4xl">
            One free hero shot of your active listing.
          </h2>
          <p className="mt-6 text-muted">
            New broker relationships get one complimentary aerial hero on an
            active listing. You keep the shot either way. If it helps the
            listing, we talk about the full package.
          </p>
          <Link
            href="/book"
            className="mt-8 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg hover:bg-accent/90"
          >
            Claim the free shot
          </Link>
        </div>
      </section>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l border-accent pl-6">
      <div className="small-caps text-muted">{label}</div>
      <div className="h-display mt-2 text-3xl">{value}</div>
    </div>
  );
}
