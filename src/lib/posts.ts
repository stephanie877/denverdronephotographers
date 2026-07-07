export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
};

const posts: Post[] = [
  {
    slug: "photograph-denver-cre-before-winter",
    title: "How to get your Denver CRE listing photographed before winter",
    date: "2026-07-07",
    excerpt:
      "The Front Range shoot window closes fast. Here's the priority order we run for late-summer listings.",
    body: `Denver has roughly twelve usable weeks of prime aerial-photo weather between late June and mid-October. After that, deciduous trees drop, snow lines start showing on the foothills, and every listing photo starts to look like the same washed-out gray drone shot.

If you have a listing that will go live between now and Q4, book the shoot in the next two weeks. The reason is not just weather. LoopNet indexes new imagery within days, and OM refreshes tend to lag by another one to two weeks. If you want the imagery working for you by mid-August, mid-July is the deadline.

Priority order we recommend: exterior stills first, then a short cinematic reel, then interior photography if applicable, then any 360 or mapping work. The stills unlock the listing. Everything else is enrichment.

If your listing has any airspace complexity — anything within five miles of DEN, Centennial, or Rocky Mountain Metropolitan — expect a 48-to-72-hour LAANC authorization window. Book with that lead time in mind.`,
  },
  {
    slug: "what-brokers-should-look-for-in-a-drone-photographer",
    title: "What CRE brokers should actually look for in a drone photographer",
    date: "2026-07-07",
    excerpt:
      "Five questions worth asking before you hire anyone with a Mavic and a website.",
    body: `Ask these five questions before you hire an aerial photographer for a commercial listing.

One: Are you Part 107 certified, and can you show the certificate. Anyone shooting commercial work without it is flying illegally. If the shoot triggers an FAA action, the certificate is what protects the property owner and the broker.

Two: Are you insured, and can you name my firm as an additional insured on the certificate. Most property managers and larger brokerages require this. If the photographer hesitates, move on.

Three: How do you handle controlled airspace. Denver has meaningful airspace complexity — DEN, Centennial, Rocky Mountain Metropolitan, plus TFRs during events. The correct answer includes the word LAANC and a lead-time expectation.

Four: What do you deliver and in what format. You want web-ready and print-ready sizes, sRGB for web and Adobe RGB for print, and video in at least a 4K master with social cuts. If the answer is 'JPGs', it's not a professional workflow.

Five: What is your reshoot policy for weather. Front Range weather does not care about your listing timeline. A serious operator builds a reshoot clause into the contract.`,
  },
  {
    slug: "denver-industrial-drone-photography",
    title: "Photographing Denver industrial: scale, context, access",
    date: "2026-07-07",
    excerpt:
      "Why industrial listings deserve a different aerial approach than office or multifamily.",
    body: `Industrial listings sell on three things: scale, context, and access. The photography should show all three, in that order.

Scale is the reason to fly at all. A 200,000-square-foot warehouse looks small in a ground-level photograph. From 200 feet, it reads as the asset it is. The correct altitude for an industrial hero is usually higher than for office or multifamily — you want the full footprint plus the dock configuration and truck court visible in one frame.

Context is what makes the property leaseable. Rail access, highway proximity, adjacent tenants, distance to DEN or major distribution hubs — these are the reasons a tenant chooses one industrial property over another. A good aerial photograph makes those relationships obvious without a map.

Access — dock doors, truck court depth, drive-in access, trailer parking — is where most industrial listings under-photograph. Get a low orbit around the dock face. Get an overhead of the truck court showing turning radius. These are the shots that answer the questions a logistics tenant will ask.

We shoot Denver industrial across Aurora, Commerce City, Henderson, Brighton, and the DIA submarket regularly. Ask us for property-specific samples.`,
  },
];

export function getAllPosts(): Post[] {
  return posts.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
