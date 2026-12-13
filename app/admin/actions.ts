"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { photos } from "@/app/photos";
import { serviceSlugs, services } from "@/app/site";
import home from "@/content/home.json";
import { getHome, getOrnaments, getPhotos, getService, seoPages } from "@/lib/content";
import { query } from "@/lib/db";
import { cleanOrnament, decoratedPages, ornamentDefaults } from "@/lib/ornaments";
import { referralKinds, referralStatuses } from "@/lib/referrals";
import { requireUser } from "@/lib/session";
import { readShape, type Shape } from "./fields";

const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

/** Only our own files: a path in /public or an upload in our Blob store. */
function imageUrl(value: string) {
  if (!value) return "";
  if (/^\/images\/[\w.-]+$/.test(value)) return value;
  if (/^https:\/\/[\w-]+\.public\.blob\.vercel-storage\.com\//.test(value)) return value;
  throw new Error("That image address is not allowed.");
}

async function save(key: string, data: unknown) {
  await query(
    `insert into content (key, data) values ($1, $2)
     on conflict (key) do update set data = excluded.data, updated_at = now()`,
    [key, JSON.stringify(data)],
  );
  updateTag("content");
}

export async function saveContent(key: string, form: FormData) {
  await requireUser();
  const slug = serviceSlugs.find((s) => key === s);
  if (key !== "home" && !slug) throw new Error("Unknown page");
  const defaults = (slug ? services[slug] : home) as unknown as Shape;
  const current = slug ? await getService(slug) : await getHome();
  const data = readShape(defaults, form, "") as Record<string, unknown>;
  if (slug) data.photo = (current as { photo: string }).photo; // photos are changed on the Photos page
  await save(slug ? `service:${slug}` : "home", data);
  redirect(`/admin/content/${key}?saved=1`);
}

export async function saveOrnaments(pageKey: string, form: FormData) {
  await requireUser();
  if (!Object.hasOwn(decoratedPages, pageKey)) throw new Error("Unknown page");
  const next = { ...(await getOrnaments()) };
  for (const { id } of decoratedPages[pageKey].spots) {
    next[id] =
      form.get("intent") === "reset"
        ? ornamentDefaults[id]
        : cleanOrnament(
            Object.fromEntries(Object.keys(ornamentDefaults[id]).map((field) => [field, form.get(`${id}.${field}`)])),
            ornamentDefaults[id],
          );
  }
  await save("ornaments", next);
  redirect(`/admin/decorate?page=${pageKey}&saved=1`);
}

export async function savePhoto(slot: string, form: FormData) {
  await requireUser();
  if (!Object.hasOwn(photos, slot)) throw new Error("Unknown photo");
  const key = slot as keyof typeof photos;
  const current = await getPhotos();
  const next =
    form.get("intent") === "reset"
      ? photos[key]
      : { src: imageUrl(text(form, "image")) || current[key].src, alt: text(form, "alt"), position: text(form, "position") || "50% 50%" };
  await save("photos", { ...current, [key]: next });
  redirect("/admin/photos?saved=1");
}

export async function saveSeo(path: string, form: FormData) {
  await requireUser();
  if (!Object.hasOwn(seoPages, path)) throw new Error("Unknown page");
  const rows = await query<{ data: Record<string, unknown> }>("select data from content where key = 'seo'");
  const page = seoPages[path as keyof typeof seoPages];
  await save("seo", {
    ...rows[0]?.data,
    [path]: {
      title: text(form, "title") || page.title,
      description: text(form, "description") || page.description,
      image: imageUrl(text(form, "image")) || page.image,
    },
  });
  redirect("/admin/seo?saved=1");
}

export async function savePost(id: number | null, form: FormData) {
  await requireUser();
  const title = text(form, "title");
  const slug = (text(form, "slug") || title).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  const back = `/admin/posts/${id ?? "new"}`;
  if (!title || !slug) redirect(`${back}?error=Add+a+title.`);
  const published = form.get("published") === "on";
  const values = [slug, title, text(form, "excerpt"), text(form, "body"), imageUrl(text(form, "image")), text(form, "seo_title"), text(form, "seo_description"), published];

  const clash = await query("select 1 from posts where slug = $1 and id <> $2", [slug, id ?? 0]);
  if (clash.length) redirect(`${back}?error=Another+article+already+uses+that+web+address.`);

  const rows = id
    ? await query<{ id: number }>(
        `update posts set slug=$1, title=$2, excerpt=$3, body=$4, image=$5, seo_title=$6, seo_description=$7, published=$8,
         published_at = case when $8 then coalesce(published_at, now()) else published_at end, updated_at=now()
         where id=$9 returning id`,
        [...values, id],
      )
    : await query<{ id: number }>(
        `insert into posts (slug, title, excerpt, body, image, seo_title, seo_description, published, published_at)
         values ($1,$2,$3,$4,$5,$6,$7,$8, case when $8 then now() end) returning id`,
        values,
      );
  updateTag("posts");
  redirect(`/admin/posts/${rows[0].id}?saved=1`);
}

export async function deletePost(id: number, form: FormData) {
  await requireUser();
  if (form.get("confirm") !== "on") redirect(`/admin/posts/${id}?error=Tick+the+box+to+delete.`);
  await query("delete from posts where id = $1", [id]);
  updateTag("posts");
  redirect("/admin/posts");
}

export async function updateLead(id: number, form: FormData) {
  await requireUser();
  const status = text(form, "status");
  if (!["new", "contacted", "closed"].includes(status)) throw new Error("Unknown status");
  await query("update leads set status = $1, notes = $2, referral_id = $3 where id = $4", [
    status,
    text(form, "notes").slice(0, 2000),
    Number(text(form, "referral_id")) || null,
    id,
  ]);
  redirect("/admin");
}

export async function deleteLead(id: number, form: FormData) {
  await requireUser();
  if (form.get("confirm") === "on") await query("delete from leads where id = $1", [id]);
  redirect("/admin");
}

export async function saveReferral(id: number | null, form: FormData) {
  await requireUser();
  const name = text(form, "name").slice(0, 200);
  if (!name) redirect("/admin/referrals");
  const kind = text(form, "kind");
  const status = text(form, "status");
  const website = text(form, "website");
  const values = [
    name,
    Object.hasOwn(referralKinds, kind) ? kind : "other",
    text(form, "town"),
    text(form, "contact_name"),
    text(form, "phone"),
    text(form, "email"),
    /^https?:\/\//.test(website) ? website : website && `https://${website}`,
    Object.hasOwn(referralStatuses, status) ? status : "to_contact",
    text(form, "last_contact") || null,
    text(form, "next_follow_up") || null,
    text(form, "notes").slice(0, 2000),
  ];
  if (id) {
    await query(
      `update referrals set name=$1, kind=$2, town=$3, contact_name=$4, phone=$5, email=$6, website=$7,
       status=$8, last_contact=$9, next_follow_up=$10, notes=$11 where id=$12`,
      [...values, id],
    );
  } else {
    await query(
      `insert into referrals (name, kind, town, contact_name, phone, email, website, status, last_contact, next_follow_up, notes)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      values,
    );
  }
  redirect("/admin/referrals?saved=1");
}

export async function deleteReferral(id: number, form: FormData) {
  await requireUser();
  if (form.get("confirm") === "on") await query("delete from referrals where id = $1", [id]);
  redirect("/admin/referrals");
}
