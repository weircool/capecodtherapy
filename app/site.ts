import couples from "@/content/services/couples-therapy.json";
import child from "@/content/services/child-therapy.json";
import family from "@/content/services/family-therapy.json";
import individual from "@/content/services/individual-therapy.json";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Set NEXT_PUBLIC_SITE_URL to the live domain so search engines get the right links. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const SITE_NAME = "Cape Cod Family Therapy";

export const services = {
  "couples-therapy": couples,
  "child-therapy": child,
  "family-therapy": family,
  "individual-therapy": individual,
};

export type ServiceSlug = keyof typeof services;
export const serviceSlugs = Object.keys(services) as ServiceSlug[];

export const providerFor = ({ email, phone }: { email: string | null; phone: string | null }) => ({
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#practice`,
  name: SITE_NAME,
  url: SITE_URL,
  ...(email && { email }),
  ...(phone && { telephone: `+1-${phone}` }),
  address: { "@type": "PostalAddress", addressLocality: "Mashpee", addressRegion: "MA", addressCountry: "US" },
  areaServed: { "@type": "State", name: "Massachusetts" },
});
