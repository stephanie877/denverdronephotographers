import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected aerial work for Denver commercial real estate — office, industrial, multifamily, retail, mixed-use.",
};

export default function Work() {
  return (
    <div className="container-x py-24">
      <p className="small-caps text-accent">Selected work</p>
      <h1 className="h-display mt-4 text-5xl md:text-6xl">The reel is being edited.</h1>
      <p className="mt-8 max-w-xl text-muted">
        We&rsquo;re currently rebuilding this page with fresh 2026 work across
        office, industrial, multifamily, retail, and mixed-use. In the meantime,
        we&rsquo;ll send samples relevant to your property type on request.
      </p>
      <a
        href="/book"
        className="mt-10 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg hover:bg-accent/90"
      >
        Request property-specific samples
      </a>
    </div>
  );
}
