import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

const pages = ["", "/projects", "/resume", "/about", "/contact", "/arcade", "/patch-notes", "/replay"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: siteUrl + path }));
}
