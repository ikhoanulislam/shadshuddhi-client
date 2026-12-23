import type { MetadataRoute } from "next";
import { seo } from "@/data/seo";

export default function robots(): MetadataRoute.Robots {
  if (!seo.launchReady || !seo.siteUrl) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/"
      }
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/cart"]
    },
    sitemap: new URL(
      "/sitemap.xml",
      seo.siteUrl
    ).toString()
  };
}