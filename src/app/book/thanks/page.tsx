export const metadata = { title: "Request received" };

export default function Thanks() {
  return (
    <div className="container-x py-32 text-center">
      <p className="small-caps text-accent">Got it</p>
      <h1 className="h-display mt-4 text-5xl">We&rsquo;ll be in touch within one business day.</h1>
      <p className="mt-6 text-muted">
        If it&rsquo;s urgent, reply to the confirmation email or grab a time on
        the booking calendar.
      </p>
    </div>
  );
}
