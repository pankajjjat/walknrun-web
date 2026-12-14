import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { contentPages } from "@/lib/pages";
import { site } from "@/data/site";
import { services, treatments } from "@/data/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const pages = ["", "/about", "/treatments", "/services", "/blog", "/contact", "/locations"];
  return [
    ...pages.map((p) => ({
      url: `${base}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...treatments.map((t) => ({
      url: `${base}/treatments/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...contentPages.map((p) => ({
      url: `${base}/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
