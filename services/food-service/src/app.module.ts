import { Module } from '@nestjs/common';
import { FoodsModule } from './foods/foods.module';
import { getDatabaseConfig } from './config/database.config';

@Module({
  imports: [getDatabaseConfig(), FoodsModule],
})
export class AppModule {}

