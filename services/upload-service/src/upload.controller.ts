import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('upload')
export class UploadController {
  @Post()
  @UseInterceptors(FileInterceptor('image'))
  uploadImage(@UploadedFile() file: any) {
    if (!file) {
      return { message: 'No file uploaded', imageUrl: null };
    }
    // Build public URL (absolute) so clients can use it directly
    const baseUrl = process.env.UPLOAD_PUBLIC_URL || 'http://localhost:3004';
    const relativeUrl = `/uploads/${file.filename}`;
    return {
      message: 'upload ok',
      imageUrl: `${baseUrl}${relativeUrl}`,
      relativeUrl,
    };
  }
}
