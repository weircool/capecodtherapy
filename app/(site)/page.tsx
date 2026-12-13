import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/app/components/ContactForm";
import JsonLd from "@/app/components/JsonLd";
import SiteHeader from "@/app/components/SiteHeader";
import type { Photo } from "@/app/photos";
import { providerFor, serviceSlugs } from "@/app/site";
import { buttonsFrom, getHome, getPhotos, getService, pageMetadata, telHref } from "@/lib/content";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/");

const icons = {
  couples: (
    <>
      <path d="M9 17s-6-3.600-6-7.800a3.100 3.100 0 0 1 6-1.200 3.100 3.100 0 0 1 6 1.200C15 13.400 9 17 9 17Z" />
      <path d="M13.500 18.400c1.300.900 2.500 1.600 2.500 1.600s6-3.600 6-7.800a3.100 3.100 0 0 0-6-1.200" />
    </>
  ),
  child: (
    <>
      <circle cx="12" cy="6" r="2.6" />
      <path d="m5 8 4 4v8m10-12-4 4v8m-6-8h6m-6 4h6" />
    </>
  ),
  family: (
    <>
      <circle cx="12" cy="7" r="2.6" />
      <circle cx="5" cy="10" r="2" />
      <circle cx="19" cy="10" r="2" />
      <path d="M8 20v-4a4 4 0 0 1 8 0v4M2 20v-3a3 3 0 0 1 4-2.8M22 20v-3a3 3 0 0 0-4-2.8" />
    </>
  ),
  individual: (
    <>
      <circle cx="12" cy="7" r="3.5" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2Z" />
    </>
  ),
};

// `lift` follows the tide line drawn behind the services on wide screens.
const services = [
  { name: "Couples Therapy", href: "/couples-therapy", line: "Rebuilding Connections", icon: icons.couples, dot: "bg-ink", lift: "md:top-[36px]" },
  { name: "Child Therapy", href: "/child-therapy", line: "Supporting Young Minds", icon: icons.child, dot: "bg-coral", lift: "md:top-[22px]" },
  { name: "Family Therapy", href: "/family-therapy", line: "Enhancing Family Bonds", icon: icons.family, dot: "bg-[#3f7a6c]", lift: "md:top-[62px]" },
  { name: "Individual Therapy", href: "/individual-therapy", line: "Personal Growth Support", icon: icons.individual, dot: "bg-[#3d7f86]", lift: "md:top-[46px]" },
];



const button =
  "inline-block rounded-full bg-coral font-semibold text-white transition-colors hover:bg-coral-deep";
const wrap = "mx-auto w-full max-w-6xl px-6 md:px-10";

function Snapshot({ photo, className }: { photo: Photo; className: string }) {
  return (
    <div className={`bg-white p-2 shadow-[0_18px_30px_-12px_rgba(0,0,0,0.45)] md:p-3 ${className}`}>
      <div className="relative aspect-square">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 768px) 360px, 90vw"
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
    </div>
  );
}

export default async function Home() {
  const [home, photos, ...serviceContent] = await Promise.all([
    getHome(),
    getPhotos(),
    ...serviceSlugs.map(getService),
  ]);

  const { settings, hero, mission, about, why, stories, contact } = home;
  const { contactLabel, contactLink, submitLabel } = buttonsFrom(home);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...providerFor(settings) }} />
      <SiteHeader overlay />

      <main id="top">
        <section className="relative overflow-x-clip h-[620px] md:h-[clamp(540px,40vw,680px)]">
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: photos.hero.position }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,245,238,0.88)_45%,rgba(244,245,238,0.74)_72%,transparent_92%)] md:bg-[radial-gradient(42%_62%_at_20%_40%,rgba(244,245,238,0.82)_40%,rgba(244,245,238,0.4)_70%,transparent)]" />
          <div className="relative mx-auto max-w-[1440px] px-6 pt-28 md:px-[10%] md:pt-32">
            <h1 className="text-[clamp(2.75rem,4.9vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
              {hero.headline1}
              <br />
              {hero.headline2}
            </h1>
            <p className="mt-4 max-w-[34ch] text-xl font-semibold leading-snug md:max-w-none md:text-[1.75rem]">
              {hero.sub}
            </p>
            <Link href={contactLink} className={`${button} mt-6 px-10 py-3.5 text-xl`}>
              {contactLabel}
              <svg viewBox="0 0 24 24" className="ml-2 inline size-5 align-[-0.15em]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <p className="mt-3 text-base font-semibold">{hero.online}</p>
          </div>
          <Image
            src="/images/plum.png"
            alt=""
            width={1024}
            height={1536}
            sizes="220px"
            className="pointer-events-none absolute -left-20 bottom-0 z-20 hidden w-[15vw] max-w-[240px] md:block"
          />
          <Image
            src="/images/rose.png"
            alt=""
            width={1024}
            height={1536}
            sizes="320px"
            className="pointer-events-none absolute -right-8 bottom-4 z-20 w-32 md:bottom-0 md:w-[20vw] md:max-w-[310px]"
          />
        </section>

        <section id="services" aria-label="Our services" className="relative z-10 -mt-12 md:-mt-[110px]">
          <svg viewBox="0 0 1440 222" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-[222px] w-full md:block">
            <path className="fill-dune" d="M0 192H1440V223H0Z" />
            <path className="fill-foam" d="M0 100C60 96 110 34 180 34S420 12 540 12S780 60 900 60S1140 40 1260 40S1390 66 1440 72V198C1200 220 1000 212 720 208S200 186 0 198Z" />
            <path className="stroke-tide" fill="none" strokeWidth="4" vectorEffect="non-scaling-stroke" d="M0 118C60 110 120 74 180 74S420 60 540 60S780 100 900 100S1140 84 1260 84S1390 100 1440 106" />
          </svg>
          <svg viewBox="0 0 390 56" preserveAspectRatio="none" aria-hidden="true" className="relative block h-14 w-full md:hidden">
            <path className="fill-foam" d="M0 30C60 4 110 4 190 22S320 46 390 14V57H0Z" />
            <path className="stroke-tide" fill="none" strokeWidth="3" vectorEffect="non-scaling-stroke" d="M0 46C60 22 110 22 190 38S320 58 390 32" />
          </svg>
          <ul className="relative grid grid-cols-2 gap-y-8 bg-foam px-4 pb-8 pt-4 md:h-[222px] md:grid-cols-4 md:rounded-none md:bg-transparent md:p-0">
            {services.map((s, i) => (
              <li key={s.name} className={`relative text-center ${s.lift}`}>
                <Link href={s.href} className="group block">
                <span className={`mx-auto grid size-[76px] place-items-center rounded-full border-[6px] border-foam text-white ${s.dot}`}>
                  <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {s.icon}
                  </svg>
                </span>
                <h2 className="mt-1 font-sans text-lg! tracking-normal! md:text-xl! group-hover:underline">{s.name}</h2>
                <p className="text-base leading-tight">{serviceContent[i].tagline}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="relative overflow-hidden bg-dune text-foam">
          <div className={`${wrap} relative z-10 grid items-center gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-12`}>
            <div>
              <h2 className="lg:whitespace-nowrap">{mission.heading}</h2>
              <p className="mt-5 max-w-[46ch] text-xl">{mission.lead}</p>
              <p className="mt-4 max-w-[60ch]">{mission.body}</p>
            </div>
            <div className="flex items-center justify-center">
              <Snapshot photo={photos.path} className="w-[53%] -rotate-6" />
              <Snapshot photo={photos.wade} className="-ml-4 mt-10 w-[53%] rotate-5" />
            </div>
          </div>
          <Image src="/images/grass.png" alt="" width={1024} height={1536} sizes="200px" className="pointer-events-none absolute -bottom-6 -left-14 w-36 md:w-48" />
          <Image src="/images/grass.png" alt="" width={1024} height={1536} sizes="200px" className="pointer-events-none absolute -bottom-6 -right-14 w-36 -scale-x-100 md:w-48" />
        </section>

        <section id="about" className={`${wrap} py-20 md:py-28`}>
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
            <figure>
              <Snapshot photo={photos.erin} className="-rotate-2" />
              <figcaption className="mt-5 font-semibold">Erin Aylmer, MS, MMFT</figcaption>
            </figure>
            <div className="max-w-[62ch]">
              <h2>{about.heading}</h2>
              <p className="mt-6">{about.intro}</p>
              {about.sections.map((section) => (
                <div key={section.title}>
                  <h3 className="mt-8 text-2xl">{section.title}</h3>
                  <p className="mt-2">{section.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-28">
          <div className={`${wrap} grid items-center gap-12 md:grid-cols-[1.3fr_1fr]`}>
            <div>
              <h2>{why.heading}</h2>
              <p className="mt-4 max-w-[52ch]">{why.intro}</p>
              <dl className="mt-8 divide-y divide-tide border-y border-tide">
                {why.reasons.map(({ title: term, text }) => (
                  <div key={term} className="flex flex-wrap items-baseline justify-between gap-x-6 py-5">
                    <dt className="font-serif text-2xl font-bold">{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Snapshot photo={photos.tree} className="mx-auto w-full max-w-sm rotate-3" />
          </div>
        </section>

        <section className={`${wrap} py-20 md:py-28`}>
          <h2>{stories.heading}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {stories.items.map(({ name, quote }) => (
              <figure key={name}>
                <blockquote className="font-serif text-xl leading-relaxed">“{quote}”</blockquote>
                <figcaption className="mt-4 font-semibold">{name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-tide/30 py-20 md:py-28">
          <div className={`${wrap} grid gap-12 md:grid-cols-[1fr_1.3fr]`}>
            <div>
              <h2>{contact.heading}</h2>
              <p className="mt-6">
                <a className="font-semibold underline underline-offset-4" href={telHref(settings.phone)}>{settings.phone}</a>
                <br />
                <a className="font-semibold underline underline-offset-4" href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
              <p className="mt-4">
                {settings.address}
                <br />
                {settings.availability}
              </p>
            </div>
            <ContactForm submitLabel={submitLabel} />
          </div>
        </section>
      </main>

    </>
  );
}
