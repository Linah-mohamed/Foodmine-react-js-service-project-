import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { UploadController } from './upload.controller';
import { diskStorage } from 'multer';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const uploadsPath = join(process.cwd(), 'uploads');
if (!existsSync(uploadsPath)) {
  mkdirSync(uploadsPath, { recursive: true });
}

@Module({
  imports: [
    MulterModule.register({
      storage: diskStorage({
        destination: uploadsPath,
        filename: (_req, file, cb) => {
          const timestamp = Date.now();
          const safeName = file.originalname.replace(/\s+/g, '-');
          cb(null, `${timestamp}-${safeName}`);
        },
      }),
    }),
  ],
  controllers: [UploadController],
  providers: [],
})
export class AppModule {}
