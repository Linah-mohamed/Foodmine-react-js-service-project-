import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';
import { Model } from 'mongoose';
import { User } from '../users/schemas/user.schema';
import { getModelToken } from '@nestjs/mongoose';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);
  const userModel: Model<User> = app.get(getModelToken(User.name));

  try {
    const adminEmail = 'admin1@gmail.com';
    const adminPassword = '12345';

    // Check if admin already exists
    const existingAdmin = await userModel.findOne({ email: adminEmail }).exec();
    
    if (existingAdmin) {
      console.log(`⚠️  Admin user ${adminEmail} already exists. Skipping seed.`);
      await app.close();
      process.exit(0);
    }

    console.log('🌱 Creating admin user...\n');

    // Create admin user
    await usersService.create({
      email: adminEmail,
      name: 'admin1',
      password: adminPassword,
      address: 'Tanta',
      isAdmin: true,
    });

    console.log(`✅ Admin user created successfully!`);
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log(`   Role: Admin\n`);

    await app.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin user:', error);
    await app.close();
    process.exit(1);
  }
}

bootstrap();

