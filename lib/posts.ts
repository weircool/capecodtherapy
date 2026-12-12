import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { query } from "./db";

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  published_on: string | null;
};

const columns = `id, slug, title, excerpt, body, image, seo_title, seo_description, published,
  to_char(published_at at time zone 'America/New_York', 'FMMonth FMDD, YYYY') as published_on`;

export async function getPublishedPosts() {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  return query<Post>(`select ${columns} from posts where published order by published_at desc`);
}

export async function getPublishedPost(slug: string) {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  const rows = await query<Post>(`select ${columns} from posts where published and slug = $1`, [slug]);
  return rows[0] ?? null;
}

export const getAllPosts = () => query<Post>(`select ${columns} from posts order by updated_at desc`);
export const getPostById = async (id: number) =>
  (await query<Post>(`select ${columns} from posts where id = $1`, [id]))[0] ?? null;
