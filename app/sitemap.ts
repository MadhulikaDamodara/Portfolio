import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { posts } from "@/content/posts";
import { SITE_URL } from "@/lib/site";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

// Absolute URLs are required in a sitemap, so entries are only emitted once the
// production domain is configured through NEXT_PUBLIC_SITE_URL.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  const paths = [
    "/",
    "/resume/",
    ...projects.map((p) => `/projects/${p.slug}/`),
    ...(posts.length > 0 ? ["/blog/"] : []),
  ];
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
