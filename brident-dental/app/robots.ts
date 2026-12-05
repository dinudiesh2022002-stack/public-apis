import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" }, // concept site: not for indexing
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
