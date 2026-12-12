import Link from "next/link";
import type { CalculatorDefinition } from "@zen-calculator/calculators";

export default function CalculatorCard({ def }: { def: CalculatorDefinition }) {
  return (
    <Link
      href={`/${def.slug}`}
      className="group flex flex-col rounded-2xl border border-sage-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sage-400 hover:shadow-md"
    >
      <span className="w-fit rounded-full bg-sage-100 px-2.5 py-1 text-xs font-semibold text-sage-700">
        {def.category}
      </span>
      <span className="mt-3 text-base font-semibold text-ink group-hover:text-sage-700">
        {def.title}
      </span>
      <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/60">
        {def.description}
      </span>
    </Link>
  );
}
