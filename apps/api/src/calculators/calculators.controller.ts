import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { calculators } from '@zen-calculator/calculators';
import type { InputValues } from '@zen-calculator/calculators';
import { CalculatorsService } from './calculators.service';

interface CalculateBody {
  slug: string;
  inputs: InputValues;
}

@Controller()
export class CalculatorsController {
  constructor(private readonly service: CalculatorsService) {}

  @Get('health')
  health() {
    return { status: 'ok', calculators: calculators.length, version: '0.1.0' };
  }

  @Get('calculators')
  findAll(
    @Query('category') category?: string,
    @Query('lang') lang?: string,
  ) {
    return this.service.findAll(category, lang ?? 'en');
  }

  @Get('categories')
  listCategories() {
    return this.service.listCategories();
  }

  @Get('search')
  search(@Query('q') q?: string, @Query('lang') lang?: string) {
    return this.service.search(q ?? '', lang ?? 'en');
  }

  @Get('calculators/:slug')
  findOne(@Param('slug') slug: string, @Query('lang') lang?: string) {
    const def = this.service.findOne(slug, lang ?? 'en');
    if (!def) {
      throw new NotFoundException({ error: 'Calculator not found' });
    }
    return def;
  }

  @Post('calculate')
  calculate(@Body() body: CalculateBody) {
    if (!body || typeof body.slug !== 'string' || !body.slug) {
      throw new BadRequestException({ error: 'Missing calculator slug' });
    }
    if (!body.inputs || typeof body.inputs !== 'object') {
      throw new BadRequestException({ error: 'Missing inputs' });
    }
    try {
      return this.service.evaluate(body.slug, body.inputs);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Evaluation failed';
      throw new BadRequestException({ error: message });
    }
  }
}
