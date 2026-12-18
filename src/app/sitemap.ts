import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/toilettage", "/animalerie", "/contact", "/mentions-legales"];
  const lastModified = new Date("2026-12-18");

  return routes.map((route) => ({
    url: `${SITE.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/mentions-legales" ? 0.3 : 0.85,
  }));
}
