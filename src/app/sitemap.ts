import type { MetadataRoute } from "next";
import { products } from "@/data/catalog";
import { sitePath } from "@/lib/site-path";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL || "http://localhost:3000";
  const paths = ["/", "/catalog/", "/information/", ...products.map((p) => `/catalog/${p.slug}/`)];
  return paths.map((path) => ({ url: new URL(sitePath(path), origin).href }));
}
