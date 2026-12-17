import type { MetadataRoute } from "next";
import { origin } from "@/lib/seo";
import { experiences } from "./experiences/store";
import { projects } from "./projects/store";

export default function sitemap(): MetadataRoute.Sitemap {
  // A deployment timestamp does not tell Google when an individual page changed.
  return [
    "/",
    "/about",
    "/experiences",
    "/projects",
    "/contacts",
    ...experiences.map(({ id }) => `/experiences/${id}`),
    ...projects.map(({ id }) => `/projects/${id}`),
  ].map((path) => ({ url: origin + path }));
}
