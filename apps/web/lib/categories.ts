import type { Category } from "@zen-calculator/calculators";

/** "Everyday Life" -> "everyday-life" (used in /category/[category] URLs). */
export function categoryToSlug(category: Category): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

/** "everyday-life" -> "Everyday Life". Returns undefined for unknown slugs. */
export function slugToCategory(slug: string): Category | undefined {
  const normalized = slug.toLowerCase();
  const map: Record<string, Category> = {
    finance: "Finance",
    health: "Health",
    math: "Math",
    physics: "Physics",
    construction: "Construction",
    statistics: "Statistics",
    "everyday-life": "Everyday Life",
  };
  return map[normalized];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://zencalculator.app";
