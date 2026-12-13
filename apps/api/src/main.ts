import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  preloadAllLocales,
  setLocaleLoader,
} from '@zen-calculator/calculators';
import { loadLocaleFromDist } from '@zen-calculator/calculators/dist/node-loader.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.setGlobalPrefix('api');
  // Calculator content overlays are lazy-loaded; on the server bundle
  // size is not a concern, so register the Node loader and load every
  // locale before serving requests, keeping the synchronous
  // localize*() calls fully translated.
  setLocaleLoader(loadLocaleFromDist);
  await preloadAllLocales();
  const port = Number(process.env.PORT) || 3001;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`Zen Calculator API listening on http://localhost:${port}/api`);
}

void bootstrap();
