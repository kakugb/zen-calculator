import type { MetadataRoute } from "next";
import { calculators, categories } from "@zen-calculator/calculators";
import { categoryToSlug, SITE_URL } from "@/lib/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "daily", priority: 1 },
    ...categories.map((category) => ({
      url: `${SITE_URL}/category/${categoryToSlug(category)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...calculators.map((def) => ({
      url: `${SITE_URL}/${def.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
