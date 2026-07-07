import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 py-12 text-sm text-muted">
      <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="h-display text-lg text-fg">
            Denver Drone<span className="text-accent">.</span>
          </div>
          <p className="mt-2 max-w-md">
            FAA Part 107 aerial photography and video for Denver commercial real
            estate. Insured. Denver metro & Front Range.
          </p>
        </div>
        <div className="flex flex-wrap gap-6">
          <Link href="/services" className="hover:text-fg">Services</Link>
          <Link href="/work" className="hover:text-fg">Work</Link>
          <Link href="/pricing" className="hover:text-fg">Pricing</Link>
          <Link href="/journal" className="hover:text-fg">Journal</Link>
          <Link href="/book" className="hover:text-fg">Book</Link>
        </div>
      </div>
      <div className="container-x mt-8 text-xs">
        © {new Date().getFullYear()} Denver Drone Photographers · FAA Part 107 Certified
      </div>
    </footer>
  );
}
