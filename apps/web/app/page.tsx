import type { Metadata } from "next";
import {
  calculators,
  categories,
  getPopularCalculators,
} from "@zen-calculator/calculators";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Zen Calculator — Free Online Calculators",
  description:
    "Free, fast and simple online calculators for finance, health, maths, physics, construction, statistics and everyday life. No sign-up, no clutter.",
};

export default function HomePage() {
  return (
    <HomeClient
      calculators={calculators}
      categories={categories}
      popular={getPopularCalculators()}
    />
  );
}
