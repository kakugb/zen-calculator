import { Injectable } from '@nestjs/common';
import {
  calculators,
  categories,
  evaluateCalculator,
  getCalculatorBySlug,
  getCalculatorsByCategory,
  getPopularCalculators,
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
  findAll(category?: string): CalculatorDefinition[] {
    if (category) {
      const match = categories.find(
        (c) => c.toLowerCase() === category.toLowerCase(),
      );
      if (!match) return [];
      return getCalculatorsByCategory(match);
    }
    return calculators;
  }

  findOne(slug: string): CalculatorDefinition | undefined {
    return getCalculatorBySlug(slug);
  }

  listCategories(): CategoryCount[] {
    return categories.map((name) => ({
      name,
      count: getCalculatorsByCategory(name).length,
    }));
  }

  search(query: string): CalculatorDefinition[] {
    if (!query.trim()) return [];
    return searchCalculators(query);
  }

  getPopular(): CalculatorDefinition[] {
    return getPopularCalculators();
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
