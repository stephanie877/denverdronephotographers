export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Denver Drone Photographers",
    description:
      "FAA Part 107 aerial photography and video for Denver commercial real estate.",
    url: "https://denverdronephotographers.com",
    telephone: "",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Denver",
      addressRegion: "CO",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Denver" },
      { "@type": "City", name: "Aurora" },
      { "@type": "City", name: "Boulder" },
      { "@type": "City", name: "Lakewood" },
      { "@type": "City", name: "Commerce City" },
    ],
    priceRange: "$$",
    sameAs: [],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
