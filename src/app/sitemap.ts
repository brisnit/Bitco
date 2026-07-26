import type { MetadataRoute } from "next";
import { applications } from "@/lib/data/applications";
import { productFamilies } from "@/lib/data/families";
import { products } from "@/lib/data/products";
import { resources } from "@/lib/data/resources";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/find-your-bit`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/applications`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/custom-tools`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/resources`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/about`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/quote`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  return [
    ...staticRoutes,
    ...productFamilies.map((f) => ({
      url: `${base}/products/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: `${base}/products/${p.family}/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...applications.map((a) => ({
      url: `${base}/applications/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...resources.map((r) => ({
      url: `${base}/resources/${r.slug}`,
      lastModified: new Date(r.updated),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
