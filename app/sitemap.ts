import type { MetadataRoute } from "next";
import { SITE_URL, serviceSlugs } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...serviceSlugs.map((slug) => `/${slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
