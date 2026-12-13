import Link from "next/link";
import { getOrnaments } from "@/lib/content";
import { decoratedPages } from "@/lib/ornaments";
import { requireUser } from "@/lib/session";
import { saveOrnaments } from "../../actions";
import { button, quiet, Saved } from "../../ui";
import SpotEditor from "./SpotEditor";

export default async function Decorate({ searchParams }: PageProps<"/admin/decorate">) {
  await requireUser();
  const params = await searchParams;
  const key = typeof params.page === "string" && Object.hasOwn(decoratedPages, params.page) ? params.page : "home";
  const page = decoratedPages[key];
  const chosen = await getOrnaments();

  return (
    <>
      <h1 className="mb-3 text-3xl">Decorate</h1>
      <p className="mb-5">Choose plants and a background for each section. Changes show on the site once you save.</p>
      <Saved show={params.saved as string} />
      <nav aria-label="Pages to decorate" className="mb-6 flex flex-wrap gap-2">
        {Object.entries(decoratedPages).map(([slug, { label }]) => (
          <Link key={slug} href={`/admin/decorate?page=${slug}`} aria-current={slug === key ? "page" : undefined} className={`${quiet} aria-[current=page]:bg-ink aria-[current=page]:text-foam`}>
            {label}
          </Link>
        ))}
      </nav>
      <form key={key} action={saveOrnaments.bind(null, key)} className="grid gap-4">
        {page.spots.map(({ id, label, base, photos }) => (
          <SpotEditor key={id} id={id} label={label} base={base} photos={!!photos} saved={chosen[id]} />
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <button className={button}>Save</button>
          <button className={quiet} name="intent" value="reset">Put this page back to the original</button>
          <Link href={page.path} target="_blank" className="underline underline-offset-4">Open the page</Link>
        </div>
      </form>
    </>
  );
}
