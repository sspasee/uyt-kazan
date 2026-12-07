import type { MetadataRoute } from "next";
import { sitePath } from "@/lib/site-path";

export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  const origin = process.env.SITE_URL;
  return origin && process.env.SITE_INDEXABLE === "true"
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: new URL(sitePath("/sitemap.xml"), origin).href }
    : { rules: { userAgent: "*", disallow: "/" } };
}
