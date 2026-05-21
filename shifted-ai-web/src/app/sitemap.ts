import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";
import { posts } from "@/data/posts";
import { modules } from "@/data/modules";

const staticRoutes = [
  "/",
  "/features",
  "/pricing",
  "/integrations",
  "/customers",
  "/testimonials",
  "/about",
  "/blog",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = staticRoutes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
  const postRoutes = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  // Anchors are not separate URLs but listing module slugs explicitly helps
  // social previews target the right deep-link.
  const moduleRoutes = modules.map((m) => ({
    url: `${SITE_URL}/features#${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...fixed, ...postRoutes, ...moduleRoutes];
}
