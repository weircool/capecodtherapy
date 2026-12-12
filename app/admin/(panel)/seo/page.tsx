import { getSeo, seoPages, type SeoPath } from "@/lib/content";
import { requireUser } from "@/lib/session";
import { saveSeo } from "../../actions";
import ImagePicker from "../../ImagePicker";
import { button, card, input, Saved } from "../../ui";

export default async function SeoEditor({ searchParams }: PageProps<"/admin/seo">) {
  await requireUser();
  const paths = Object.keys(seoPages) as SeoPath[];
  const values = await Promise.all(paths.map(getSeo));
  return (
    <>
      <h1 className="mb-2 text-3xl">Search and sharing</h1>
      <p className="mb-5">How each page looks in Google results and when shared. Aim for about 60 characters in a title and 155 in a description.</p>
      <Saved show={(await searchParams).saved as string} />
      <div className="grid gap-4">
        {paths.map((path, i) => (
          <form key={path} action={saveSeo.bind(null, path)} className={`${card} grid gap-3`}>
            <h2 className="text-xl!">{path === "/" ? "Home" : path}</h2>
            <label>Title<input className={input} name="title" defaultValue={values[i].title} maxLength={120} /></label>
            <label>Description<textarea className={input} name="description" defaultValue={values[i].description} rows={3} maxLength={300} /></label>
            <details>
              <summary className="cursor-pointer underline">Share image</summary>
              <ImagePicker name="image" value={values[i].image} />
            </details>
            <div><button className={button}>Save</button></div>
          </form>
        ))}
      </div>
    </>
  );
}
