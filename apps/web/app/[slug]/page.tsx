import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  calculators,
  getCalculatorBySlug,
  getRelatedCalculators,
} from "@zen-calculator/calculators";
import CalculatorPageClient from "@/components/CalculatorPageClient";
import { SITE_URL } from "@/lib/categories";

export function generateStaticParams() {
  return calculators.map((def) => ({ slug: def.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const def = getCalculatorBySlug(slug);
  if (!def) return {};
  return {
    title: `${def.title} | Zen Calculator`,
    description: def.description,
    keywords: def.keywords,
    openGraph: {
      title: `${def.title} | Zen Calculator`,
      description: def.description,
      type: "website",
      url: `${SITE_URL}/${def.slug}`,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const def = getCalculatorBySlug(slug);
  if (!def) notFound();
  const related = getRelatedCalculators(def, 6);
  return <CalculatorPageClient def={def} related={related} />;
}
