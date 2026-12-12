import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { SITE_URL, serviceSlugs } from "./site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const paths = ["", ...serviceSlugs.map((slug) => `/${slug}`), "/blog", ...posts.map((p) => `/blog/${p.slug}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
