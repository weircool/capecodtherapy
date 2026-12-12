import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photos } from "../photos";
import { PHONE, PHONE_HREF, SITE_NAME, SITE_URL, provider, services, serviceSlugs, type ServiceSlug } from "../site";
import JsonLd from "./JsonLd";
import SiteHeader from "./SiteHeader";

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const { title, description, photo } = services[slug];
  const image = photos[photo as keyof typeof photos].src;
  return {
    title,
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title, description, url: `/${slug}`, siteName: SITE_NAME, type: "website", images: [image] },
  };
}

const wrap = "mx-auto w-full max-w-3xl px-6 md:px-10";
const button = "inline-block w-full rounded-full bg-coral px-10 py-4 text-center font-semibold text-white transition-colors hover:bg-coral-deep sm:w-auto";

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const service = services[slug];
  const photo = photos[service.photo as keyof typeof photos];
  const url = `${SITE_URL}/${slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: service.name, description: service.description, url, provider },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: service.name, item: url },
              ],
            },
          ],
        }}
      />
      <SiteHeader />
      <main>
        <div className="relative h-52 md:h-96">
          <Image src={photo.src} alt={photo.alt} fill preload sizes="100vw" className="object-cover" style={{ objectPosition: photo.position }} />
          <svg viewBox="0 0 390 56" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -bottom-px h-10 w-full md:h-20">
            <path className="fill-foam" d="M0 30C60 4 110 4 190 22S320 46 390 14V57H0Z" />
            <path className="stroke-tide" fill="none" strokeWidth="3" vectorEffect="non-scaling-stroke" d="M0 46C60 22 110 22 190 38S320 58 390 32" />
          </svg>
        </div>

        <article className={`${wrap} pb-16 pt-6`}>
          <nav aria-label="Breadcrumb" className="text-base">
            <Link href="/" className="underline underline-offset-4">Home</Link> / <span aria-current="page">{service.name}</span>
          </nav>
          <h1 className="mt-4 text-[2.25rem] md:text-[3.25rem]">{service.heading}</h1>
          <p className="mt-5 text-xl">{service.intro}</p>
          <div className="mt-8">
            <Link href="/#contact" className={button}>Contact Us</Link>
          </div>

          <h2 className="mt-14">When people reach out</h2>
          <ul className="mt-5 divide-y divide-tide border-y border-tide">
            {service.reasons.map((reason) => (
              <li key={reason} className="py-4">{reason}</li>
            ))}
          </ul>

          <h2 className="mt-14">What we work on</h2>
          <p className="mt-5">{service.work}</p>

          <h2 className="mt-14">Common questions</h2>
          {service.faqs.map((faq) => (
            <section key={faq.q} className="mt-6">
              <h3 className="text-xl">{faq.q}</h3>
              <p className="mt-2">{faq.a}</p>
            </section>
          ))}
        </article>

        <section className="bg-dune py-14 text-foam">
          <div className={wrap}>
            <h2>Reach out to us today</h2>
            <p className="mt-4">
              Send a message, or call <a className="font-semibold underline underline-offset-4" href={PHONE_HREF}>{PHONE}</a>.
            </p>
            <div className="mt-6">
              <Link href="/#contact" className={button}>Contact Us</Link>
            </div>
          </div>
        </section>

        <nav aria-label="Other services" className={`${wrap} py-14`}>
          <h2>Other services</h2>
          <ul className="mt-5 divide-y divide-tide border-y border-tide">
            {serviceSlugs.filter((s) => s !== slug).map((s) => (
              <li key={s}>
                <Link href={`/${s}`} className="flex flex-col py-4 hover:underline sm:flex-row sm:justify-between">
                  <span className="font-serif text-2xl font-bold">{services[s].name}</span>
                  <span>{services[s].tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </>
  );
}
