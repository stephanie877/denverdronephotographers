import Link from "next/link";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="h-display text-lg tracking-tightest">
          Denver Drone<span className="text-accent">.</span>
        </Link>
        <nav className="hidden gap-8 text-sm text-muted md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-fg">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/book"
          className="rounded-full border border-accent px-4 py-2 text-sm text-accent transition hover:bg-accent hover:text-bg"
        >
          Book a shoot
        </Link>
      </div>
    </header>
  );
}
