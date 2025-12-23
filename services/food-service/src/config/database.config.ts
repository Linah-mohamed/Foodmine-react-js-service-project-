import { MongooseModule } from '@nestjs/mongoose';

export function getDatabaseConfig() {
  return MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/foodmine');
}

