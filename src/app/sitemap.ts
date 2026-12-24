import type { MetadataRoute } from "next";
import { origin } from "@/lib/seo";
import { experiences } from "./experiences/store";
import research from "@/data/research.json";
import { visibleResearch } from "@/lib/profile";
import { projects } from "./projects/store";

export default function sitemap(): MetadataRoute.Sitemap {
  // A deployment timestamp does not tell Google when an individual page changed.
  return [
    "/",
    "/about",
    "/experiences",
    "/research",
    "/projects",
    "/contacts",
    ...experiences.map(({ id }) => `/experiences/${id}`),
    ...visibleResearch(research).map(({ id }) => `/research/${id}`),
    ...projects.map(({ id }) => `/projects/${id}`),
  ].map((path) => ({ url: origin + path }));
}
