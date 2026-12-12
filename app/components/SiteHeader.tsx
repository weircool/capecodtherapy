import Link from "next/link";
import { getHome, telHref } from "@/lib/content";
import { SITE_NAME, services, serviceSlugs } from "../site";
import MobileMenu from "./MobileMenu";

const desktop = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Articles" },
  { href: "/#contact", label: "Contact" },
];

const mobile = [
  { href: "/", label: "Home" },
  ...serviceSlugs.map((slug) => ({ href: `/${slug}`, label: services[slug].name })),
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Articles" },
  { href: "/#contact", label: "Contact" },
];

/** `overlay` lays the header over a photo (home page). */
export default async function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const { phone } = (await getHome()).settings;
  return (
    <header className={overlay ? "absolute inset-x-0 top-0 z-30" : "relative z-30 bg-foam"}>
      <div className="mx-auto flex max-w-[1440px] items-start justify-between gap-4 px-5 py-4 md:px-[6%] md:pt-7">
        <Link href="/" className="leading-tight">
          <span className="block font-serif text-[1.35rem] font-bold md:text-[2.4rem]">{SITE_NAME}</span>
          <span className="text-base font-medium md:text-xl">Erin Aylmer, MS, MMFT</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7 pt-2 font-semibold">
            {desktop.map((item) => (
              <li key={item.href}>
                <Link className="underline-offset-8 hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu items={mobile} phone={phone} phoneHref={telHref(phone)} />
      </div>
    </header>
  );
}
