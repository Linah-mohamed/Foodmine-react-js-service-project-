import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { Food, FoodDocument } from '../foods/schemas/food.schema';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const foodModel: Model<FoodDocument> = app.get(getModelToken(Food.name));

  try {
    const count = await foodModel.countDocuments();
    console.log(`Found ${count} foods in database.`);
    
    if (count === 0) {
      console.log('✅ Database is already empty.');
      await app.close();
      process.exit(0);
    }

    await foodModel.deleteMany({});
    console.log(`✅ Successfully deleted ${count} foods from database.`);
    
    await app.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error clearing foods:', error);
    await app.close();
    process.exit(1);
  }
}

bootstrap();

