import { getPhotos } from "@/lib/content";
import { requireUser } from "@/lib/session";
import { savePhoto } from "../../actions";
import ImagePicker from "../../ImagePicker";
import { button, card, input, quiet, Saved } from "../../ui";

const names = {
  hero: "Home page top photo, and Couples Therapy",
  path: "First snapshot, and Family Therapy",
  wade: "Second snapshot",
  tree: "Why Choose Us, and Child Therapy",
  erin: "Portrait",
  dunes: "Individual Therapy",
};

export default async function Photos({ searchParams }: PageProps<"/admin/photos">) {
  await requireUser();
  const photos = await getPhotos();
  return (
    <>
      <h1 className="mb-2 text-3xl">Photos</h1>
      <p className="mb-5">Only upload photos you have permission to publish.</p>
      <Saved show={(await searchParams).saved as string} />
      <div className="grid gap-4">
        {(Object.keys(names) as (keyof typeof names)[]).map((slot) => (
          <form key={`${slot}-${photos[slot].src}`} action={savePhoto.bind(null, slot)} className={`${card} grid gap-3`}>
            <h2 className="text-xl!">{names[slot]}</h2>
            <ImagePicker name="image" value={photos[slot].src} generate={slot !== "erin"} />
            <label>
              Description (read aloud to blind visitors)
              <input className={input} name="alt" defaultValue={photos[slot].alt} />
            </label>
            <label>
              Keep in view when cropped
              <select className={input} name="position" defaultValue={photos[slot].position}>
                <option value={photos[slot].position}>As now</option>
                <option value="50% 0%">Top</option>
                <option value="50% 50%">Middle</option>
                <option value="50% 100%">Bottom</option>
              </select>
            </label>
            <div className="flex flex-wrap gap-3">
              <button className={button}>Save</button>
              <button className={quiet} name="intent" value="reset">Restore original</button>
            </div>
          </form>
        ))}
      </div>
    </>
  );
}
