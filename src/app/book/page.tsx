import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a shoot",
  description:
    "Book an aerial photography shoot for your Denver commercial property.",
};

const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK || "";

export default function Book() {
  return (
    <div className="container-x py-24">
      <p className="small-caps text-accent">Book</p>
      <h1 className="h-display mt-4 text-5xl md:text-6xl">
        Lock a slot in ~90 seconds.
      </h1>
      <p className="mt-6 max-w-xl text-muted">
        Pick a package, pick a time, done. If the property has anything unusual
        (airspace, height restrictions, restricted access), we&rsquo;ll flag it
        before the flight.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-lg border border-border/60 bg-surface p-2">
          {CAL_LINK ? (
            <iframe
              src={`https://cal.com/${CAL_LINK}?embed=true&theme=dark`}
              className="h-[720px] w-full rounded-md"
              title="Book a shoot"
            />
          ) : (
            <div className="flex h-[420px] items-center justify-center rounded-md border border-dashed border-border text-center text-sm text-muted">
              <div>
                <div className="h-display text-2xl text-fg">Booking calendar coming online</div>
                <p className="mt-3 max-w-sm">
                  Cal.com embed will slot in here once the account is connected.
                  In the meantime, use the form on the right.
                </p>
              </div>
            </div>
          )}
        </div>

        <form
          action="/api/lead"
          method="POST"
          className="space-y-4 rounded-lg border border-border/60 p-8"
        >
          <div>
            <label className="small-caps text-muted">Name</label>
            <input name="name" required className="mt-2 w-full rounded-md border border-border bg-transparent px-3 py-2" />
          </div>
          <div>
            <label className="small-caps text-muted">Firm</label>
            <input name="firm" className="mt-2 w-full rounded-md border border-border bg-transparent px-3 py-2" />
          </div>
          <div>
            <label className="small-caps text-muted">Email</label>
            <input name="email" type="email" required className="mt-2 w-full rounded-md border border-border bg-transparent px-3 py-2" />
          </div>
          <div>
            <label className="small-caps text-muted">Property address</label>
            <input name="address" className="mt-2 w-full rounded-md border border-border bg-transparent px-3 py-2" />
          </div>
          <div>
            <label className="small-caps text-muted">What do you need</label>
            <textarea name="notes" rows={4} className="mt-2 w-full rounded-md border border-border bg-transparent px-3 py-2" />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg hover:bg-accent/90"
          >
            Send request
          </button>
          <p className="text-xs text-muted">
            We reply within one business day.
          </p>
        </form>
      </div>
    </div>
  );
}
