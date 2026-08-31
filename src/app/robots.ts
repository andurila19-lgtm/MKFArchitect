import { MetadataRoute } from "next";
import { studioConfig } from "@/data/studioConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${studioConfig.seo.siteUrl}/sitemap.xml`,
  };
}
