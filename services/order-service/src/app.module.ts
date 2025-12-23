import { Module } from '@nestjs/common';
import { OrdersModule } from './orders/orders.module';
import { getDatabaseConfig } from './config/database.config';

@Module({
  imports: [getDatabaseConfig(), OrdersModule],
})
export class AppModule {}
