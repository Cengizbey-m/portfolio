import type { MetadataRoute } from "next";
import { games } from "@/data/games";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

const pages = ["", "/projects", "/resume", "/about", "/contact", "/arcade", "/patch-notes", "/replay"];

export default function sitemap(): MetadataRoute.Sitemap {
  const boxes = projects.map(({ slug }) => `/projects/${slug}`);
  const cartridges = games.map(({ slug }) => `/arcade/${slug}`);
  return [...pages, ...boxes, ...cartridges].map((path) => ({ url: siteUrl + path }));
}
