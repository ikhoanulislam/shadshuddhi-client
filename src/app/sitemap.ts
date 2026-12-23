import type { MetadataRoute } from "next";
import { seo } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!seo.siteUrl || !seo.launchReady) {
    return [];
  }

  const routes = [
    { path: "/", priority: 1 },
    { path: "/product", priority: 0.9 },
    { path: "/contact", priority: 0.6 },
    { path: "/delivery-returns", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 }
  ];

  return routes.map(route => ({
    url: new URL(route.path, seo.siteUrl!).href,
    priority: route.priority
  }));
}