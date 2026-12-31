import type { MetadataRoute } from "next";
import { games } from "@/data/games";
import { chapters } from "@/data/manual";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

const pages = ["", "/projects", "/resume", "/about", "/contact", "/arcade", "/manual", "/patch-notes", "/replay"];

export default function sitemap(): MetadataRoute.Sitemap {
  const boxes = projects.map(({ slug }) => `/projects/${slug}`);
  const cartridges = games.map(({ slug }) => `/arcade/${slug}`);
  const booklet = chapters.map(({ slug }) => `/manual/${slug}`);
  return [...pages, ...boxes, ...cartridges, ...booklet].map((path) => ({ url: siteUrl + path }));
}
