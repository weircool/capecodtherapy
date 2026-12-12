import Link from "next/link";
import { getHome, telHref } from "@/lib/content";
import { SITE_NAME, services, serviceSlugs } from "../site";

export default async function SiteFooter() {
  const { settings } = (await getHome());
  const link = "inline-block py-2 underline-offset-4 hover:underline";
  return (
    <footer className="bg-dune py-12 text-foam">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-3 md:px-10">
        <nav aria-label="Services">
          <ul>
            {serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link className={link} href={`/${slug}`}>{services[slug].name}</Link>
              </li>
            ))}
            <li>
              <Link className={link} href="/blog">Articles</Link>
            </li>
          </ul>
        </nav>
        <p>
          <a className={link} href={telHref(settings.phone)}>{settings.phone}</a>
          <br />
          <a className={link} href={`mailto:${settings.email}`}>{settings.email}</a>
          <br />
          {settings.address}. {settings.availability}.
        </p>
        <p>
          In a crisis? Call or text{" "}
          <a className="font-semibold underline underline-offset-4" href="tel:988">988</a>, or call 911.
        </p>
        <p className="text-base md:col-span-3">© 2026 {SITE_NAME}</p>
      </div>
    </footer>
  );
}
