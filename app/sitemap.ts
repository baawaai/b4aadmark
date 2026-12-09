import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = ["/", "/home", "/about", "/services", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: "2026-12-09",
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/contact" ? 0.8 : 0.7,
  }));
}