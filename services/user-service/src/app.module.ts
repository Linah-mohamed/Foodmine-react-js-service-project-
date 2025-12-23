import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { getDatabaseConfig } from './config/database.config';

@Module({
  imports: [getDatabaseConfig(), UsersModule],
})
export class AppModule {}
