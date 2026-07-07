import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Denver-based, CRE-focused aerial photography team. FAA Part 107 certified and insured.",
};

export default function About() {
  return (
    <div className="container-x py-24">
      <p className="small-caps text-accent">About</p>
      <h1 className="h-display mt-4 text-5xl md:text-6xl">
        Denver-based. CRE-only. On purpose.
      </h1>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <div className="space-y-6 text-muted">
          <p>
            Denver Drone Photographers is a Front Range aerial photography
            studio built specifically for commercial real estate. We don&rsquo;t
            shoot weddings. We don&rsquo;t shoot residential. We shoot the
            listings, campuses, sites, and buildings that broker teams need to
            move.
          </p>
          <p>
            Every flight is Part 107 compliant, LAANC-authorized where
            required, and fully insured. A certificate of insurance is
            available on request, naming your firm as an additional insured
            when needed.
          </p>
          <p>
            <span className="text-fg">Founder bio and photo coming shortly.</span>{" "}
            In the meantime, if you&rsquo;d like to know more about who&rsquo;s
            flying your listing, ask &mdash; we&rsquo;d rather answer directly.
          </p>
        </div>

        <div className="space-y-8">
          <Fact k="Coverage" v="Denver metro & Front Range" />
          <Fact k="Certification" v="FAA Part 107 Remote Pilot" />
          <Fact k="Insurance" v="Commercial liability, COI on request" />
          <Fact k="Turnaround" v="48 hours standard, 24 hours rush" />
          <Fact k="Focus" v="Office, industrial, multifamily, retail, mixed-use" />
        </div>
      </div>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-l border-accent pl-6">
      <div className="small-caps text-muted">{k}</div>
      <div className="mt-2 text-lg text-fg">{v}</div>
    </div>
  );
}
