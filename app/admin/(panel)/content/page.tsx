import Link from "next/link";
import { services, serviceSlugs } from "@/app/site";
import { card } from "../../ui";

export default function ContentList() {
  const pages = [["home", "Home page, menu, buttons, contact details and testimonials"], ...serviceSlugs.map((s) => [s, services[s].name])];
  return (
    <>
      <h1 className="mb-5 text-3xl">Page text</h1>
      <ul className="grid gap-3">
        {pages.map(([key, label]) => (
          <li key={key}>
            <Link href={`/admin/content/${key}`} className={`${card} block font-semibold hover:underline`}>{label}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
