import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // Enable CORS
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global exception filter for better error messages
  app.use((err: any, req: any, res: any, next: any) => {
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({
        message: 'Invalid JSON in request body. Please check your JSON format.',
        error: 'Bad Request',
        statusCode: 400,
      });
    }
    next(err);
  });

  // Set global prefix
  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3002;
  await app.listen(port);
  logger.log(`Food Service is running on: http://localhost:${port}`);
  logger.log(`MongoDB URI: ${process.env.MONGODB_URI || 'mongodb://localhost:27017/foodmine'}`);
}

bootstrap().catch((error) => {
  console.error('Error starting Food Service:', error);
  process.exit(1);
});

