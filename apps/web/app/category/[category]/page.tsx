import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  categories,
  getCalculatorsByCategory,
} from "@zen-calculator/calculators";
import CategoryPageClient from "@/components/CategoryPageClient";
import { categoryToSlug, slugToCategory, SITE_URL } from "@/lib/categories";

export function generateStaticParams() {
  return categories.map((category) => ({ category: categoryToSlug(category) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = slugToCategory(category);
  if (!cat) return {};
  return {
    title: `${cat} Calculators | Zen Calculator`,
    description: `Free ${cat.toLowerCase()} calculators — fast, simple and free.`,
    openGraph: {
      title: `${cat} Calculators | Zen Calculator`,
      description: `Free ${cat.toLowerCase()} calculators — fast, simple and free.`,
      type: "website",
      url: `${SITE_URL}/category/${categoryToSlug(cat)}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = slugToCategory(category);
  if (!cat) notFound();
  const defs = getCalculatorsByCategory(cat);
  return <CategoryPageClient category={cat} calculators={defs} />;
}
