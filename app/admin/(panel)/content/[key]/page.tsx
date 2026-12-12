import { notFound } from "next/navigation";
import { services, serviceSlugs } from "@/app/site";
import home from "@/content/home.json";
import { getHome, getService } from "@/lib/content";
import { requireUser } from "@/lib/session";
import { saveContent } from "../../../actions";
import type { Shape } from "../../../fields";
import { button, Saved } from "../../../ui";
import Fields from "./Fields";

export default async function EditContent({ params, searchParams }: PageProps<"/admin/content/[key]">) {
  await requireUser();
  const { key } = await params;
  const slug = serviceSlugs.find((s) => s === key);
  if (key !== "home" && !slug) notFound();
  const defaults = (slug ? services[slug] : home) as unknown as Shape;
  const value = (slug ? await getService(slug) : await getHome()) as unknown as Shape;

  return (
    <>
      <h1 className="mb-5 text-3xl">{slug ? services[slug].name : "Home page"}</h1>
      <Saved show={(await searchParams).saved as string} />
      <form action={saveContent.bind(null, key)} className="grid gap-4">
        <Fields shape={defaults} value={value} path="" name="" />
        <div><button className={button}>Save</button></div>
      </form>
    </>
  );
}
