import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { FoodsService } from '../foods/foods.service';
import { Model } from 'mongoose';
import { Food, FoodDocument } from '../foods/schemas/food.schema';
import { getModelToken } from '@nestjs/mongoose';

const sampleFoods = [
  {
    name: 'Margherita Pizza',
    price: 12.99,
    tags: ['Italian', 'FastFood', 'Vegetarian'],
    origins: ['Italy'],
    cookTime: '20-30 min',
    imageUrl: '/foods/food-1.jpg',
    calories: 250,
    protein: 12,
    fat: 10,
    carbs: 30,
    stars: 4.5,
    favorite: 0,
  },
  {
    name: 'Pepperoni Pizza',
    price: 14.99,
    tags: ['Italian', 'FastFood'],
    origins: ['Italy', 'America'],
    cookTime: '20-30 min',
    imageUrl: '/foods/food-2.jpg',
    calories: 300,
    protein: 15,
    fat: 18,
    carbs: 32,
    stars: 4.8,
    favorite: 0,
  },
  {
    name: 'Chicken Burger',
    price: 9.99,
    tags: ['FastFood', 'American', 'burger'],
    origins: ['America'],
    cookTime: '15-20 min',
    imageUrl: '/foods/food-3.jpg',
    calories: 450,
    protein: 25,
    fat: 20,
    carbs: 35,
    stars: 4.3,
    favorite: 0,
  },
  {
    name: 'Beef Burger',
    price: 11.99,
    tags: ['FastFood', 'American', 'burger'],
    origins: ['America'],
    cookTime: '15-20 min',
    imageUrl: '/foods/food-4.jpg',
    calories: 550,
    protein: 30,
    fat: 28,
    carbs: 38,
    stars: 4.6,
    favorite: 0,
  },
  {
    name: 'Vegetable Salad',
    price: 7.99,
    tags: ['Healthy', 'Vegetarian', 'Salad'],
    origins: ['Mediterranean'],
    cookTime: '10 min',
    imageUrl: '/foods/food-5.jpg',
    calories: 120,
    protein: 5,
    fat: 3,
    carbs: 20,
    stars: 4.2,
    favorite: 0,
  },
  {
    name: 'Caesar Salad',
    price: 8.99,
    tags: ['Healthy', 'Salad'],
    origins: ['Mexico', 'America'],
    cookTime: '10 min',
    imageUrl: '/foods/food-6.jpg',
    calories: 180,
    protein: 8,
    fat: 12,
    carbs: 15,
    stars: 4.4,
    favorite: 0,
  },
];

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const foodsService = app.get(FoodsService);
  const foodModel: Model<FoodDocument> = app.get(getModelToken(Food.name));

  try {
    // Check if foods already exist
    const existingCount = await foodModel.countDocuments();
    const forceReseed = process.argv.includes('--force') || process.argv.includes('-f');
    
    if (existingCount > 0 && !forceReseed) {
      console.log(`⚠️  Found ${existingCount} existing foods. Skipping seed.`);
      console.log('   To re-seed, use: npm run seed -- --force');
      await app.close();
      process.exit(0);
    }

    if (existingCount > 0 && forceReseed) {
      console.log(`🗑️  Deleting ${existingCount} existing foods...`);
      await foodModel.deleteMany({});
      console.log('✅ Cleared existing foods\n');
    }

    console.log('🌱 Starting to seed foods...\n');

    // Add sample foods
    for (const food of sampleFoods) {
      await foodsService.create(food);
      console.log(`✅ Added: ${food.name}`);
    }

    console.log(`\n🎉 Successfully seeded ${sampleFoods.length} foods!`);
    await app.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding foods:', error);
    await app.close();
    process.exit(1);
  }
}

bootstrap();

