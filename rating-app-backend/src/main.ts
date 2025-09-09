// src/main.ts

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // This is the line that was missing from your file
  app.enableCors(); 
  await app.listen(3001);
}
bootstrap();