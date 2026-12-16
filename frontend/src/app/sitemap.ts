import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

const routes: {
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/products/jhariawatch", priority: 0.9, changeFrequency: "weekly" },
  { path: "/transparency", priority: 0.7, changeFrequency: "monthly" },
  { path: "/investors", priority: 0.7, changeFrequency: "monthly" },
  { path: "/reports", priority: 0.7, changeFrequency: "monthly" },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/cookies-policy", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
