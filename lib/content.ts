import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { services, type ServiceSlug } from "@/app/site";
import { photos, type Photo } from "@/app/photos";
import home from "@/content/home.json";
import { query } from "./db";

/** Text in the repo is the default; anything saved in the admin replaces it. */
async function stored<T extends object>(key: string, defaults: T): Promise<T> {
  "use cache";
  cacheTag("content");
  cacheLife("hours");
  const rows = await query<{ data: Partial<T> }>("select data from content where key = $1", [key]);
  return { ...defaults, ...rows[0]?.data };
}

export type Home = typeof home;
export type Service = (typeof services)[ServiceSlug];
export type PhotoKey = keyof typeof photos;
export type Seo = { title: string; description: string; image: string };

export const getHome = () => stored<Home>("home", home);
export const getService = (slug: ServiceSlug) => stored<Service>(`service:${slug}`, services[slug]);
export const getPhotos = () => stored<Record<PhotoKey, Photo>>("photos", photos);

export const seoPages = {
  "/": {
    title: "Family & Couples Therapy in Massachusetts | Cape Cod Family Therapy",
    description: "Couples, child, family and individual therapy, online throughout Massachusetts.",
    image: photos.hero.src,
  },
  ...(Object.fromEntries(
    Object.entries(services).map(([slug, s]) => [
      `/${slug}`,
      { title: `${s.title} | Cape Cod Family Therapy`, description: s.description, image: photos[s.photo as PhotoKey].src },
    ]),
  ) as Record<`/${ServiceSlug}`, Seo>),
  "/blog": {
    title: "Articles on Families and Relationships | Cape Cod Family Therapy",
    description: "Articles on couples, parenting and family life from Cape Cod Family Therapy.",
    image: photos.hero.src,
  },
};

export type SeoPath = keyof typeof seoPages;

export async function getSeo(path: SeoPath): Promise<Seo> {
  const all = await stored<Record<string, Seo>>("seo", seoPages);
  return all[path];
}

export async function pageMetadata(path: SeoPath) {
  const { title, description, image } = await getSeo(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" as const, images: [image] },
  };
}

/** Button text and link from the admin, falling back to the defaults if blank or unusable. */
export function buttonsFrom({ buttons }: Home) {
  let link = buttons.contactLink;
  if (link.startsWith("#")) link = `/${link}`; // the form is on the home page
  return {
    contactLabel: buttons.contactLabel || home.buttons.contactLabel,
    contactLink: /^(\/(?!\/)|https?:\/\/|mailto:|tel:)/.test(link) ? link : home.buttons.contactLink,
    submitLabel: buttons.submitLabel || home.buttons.submitLabel,
  };
}

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "").slice(-10)}`;
