import { Injectable } from '@nestjs/common';
import {
  calculators,
  categories,
  evaluateCalculator,
  getCalculatorBySlug,
  getCalculatorsByCategory,
  getPopularCalculators,
  localizeCalculators,
  localizeDefinition,
  searchCalculators,
} from '@zen-calculator/calculators';
import type {
  CalculatorDefinition,
  Category,
  EvaluationResult,
  InputValues,
} from '@zen-calculator/calculators';

export interface CategoryCount {
  name: Category;
  count: number;
}

@Injectable()
export class CalculatorsService {
  findAll(category?: string, lang = 'en'): CalculatorDefinition[] {
    let defs: CalculatorDefinition[];
    if (category) {
      const match = categories.find(
        (c) => c.toLowerCase() === category.toLowerCase(),
      );
      if (!match) return [];
      defs = getCalculatorsByCategory(match);
    } else {
      defs = calculators;
    }
    return localizeCalculators(defs, lang);
  }

  findOne(slug: string, lang = 'en'): CalculatorDefinition | undefined {
    const def = getCalculatorBySlug(slug);
    return def ? localizeDefinition(def, lang) : undefined;
  }

  listCategories(): CategoryCount[] {
    return categories.map((name) => ({
      name,
      count: getCalculatorsByCategory(name).length,
    }));
  }

  search(query: string, lang = 'en'): CalculatorDefinition[] {
    if (!query.trim()) return [];
    return searchCalculators(query, lang);
  }

  getPopular(lang = 'en'): CalculatorDefinition[] {
    return localizeCalculators(getPopularCalculators(), lang);
  }

  evaluate(
    slug: string,
    inputs: InputValues,
  ): { slug: string; values: EvaluationResult['values'] } {
    const def = getCalculatorBySlug(slug);
    if (!def) {
      throw new Error('Calculator not found');
    }
    const result = evaluateCalculator(def, inputs);
    if (result.error) {
      throw new Error(result.error);
    }
    return { slug, values: result.values };
  }
}
