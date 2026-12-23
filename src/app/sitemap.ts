import type { MetadataRoute } from "next";
import { seo } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!seo.launchReady || !seo.siteUrl) {
    return [];
  }

  const routes = [
    "/",
    "/product",
    "/contact",
    "/privacy",
    "/terms",
    "/delivery-returns"
  ];

  return routes.map((route) => ({
    url: new URL(route, seo.siteUrl!).toString()
  }));
}