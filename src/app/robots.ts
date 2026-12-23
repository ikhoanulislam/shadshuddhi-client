import type { MetadataRoute } from "next";
import { seo } from "@/data/seo";

export default function robots(): MetadataRoute.Robots {
  const ready = Boolean(
    seo.siteUrl && seo.launchReady
  );

  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },

    ...(ready
      ? {
          sitemap: `${seo.siteUrl}/sitemap.xml`
        }
      : {})
  };
}