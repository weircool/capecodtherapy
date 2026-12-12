import Link from "next/link";
import { EMAIL, PHONE, PHONE_HREF, SITE_NAME, services, serviceSlugs } from "../site";

export default function SiteFooter() {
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
          </ul>
        </nav>
        <p>
          <a className={link} href={PHONE_HREF}>{PHONE}</a>
          <br />
          <a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          Mashpee, Mass. Online throughout Massachusetts.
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
