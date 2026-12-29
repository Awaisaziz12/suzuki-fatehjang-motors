import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { blogPosts } from "@/data/blog-posts";

const staticPaths = [
  "/",
  "/finance",
  "/blog",
  "/aftersale",
  "/aftersale/spareparts",
  "/aftersale/extend_warrenty",
  "/aftersale/bodyshop",
  "/sales/finance",
  "/sales/cuc",
  "/sales/insurance",
  "/sales/extend_warranty",
  "/sales/register_transfer",
  "/sales/cars/altovx",
  "/sales/cars/every",
  "/sales/cars/cultusvxr",
  "/sales/cars/wagonrvxr",
  "/sales/cars/swiftglvvt",
  "/sales/cars/fronx",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...staticPaths, ...blogPosts.map((post) => `/blog/${post.slug}`)];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `https://www.suzukifatehjang.com/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path.startsWith("/blog") ? "monthly" as const : "weekly" as const,
      priority: path === "/" ? 1 : path.startsWith("/blog") ? 0.7 : 0.6,
    }))
  );
}
