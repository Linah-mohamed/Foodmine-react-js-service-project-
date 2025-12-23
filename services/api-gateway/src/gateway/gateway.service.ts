import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class GatewayService {
  private readonly services = {
    orders: process.env.ORDER_SERVICE_URL || 'http://localhost:3003',
    foods: process.env.FOOD_SERVICE_URL || 'http://localhost:3002',
    users: process.env.USER_SERVICE_URL || 'http://localhost:3001',
    upload: process.env.UPLOAD_SERVICE_URL || 'http://localhost:3004',
    chat: process.env.CHAT_SERVICE_URL || 'http://localhost:4000',
  };

  constructor(private readonly httpService: HttpService) {}

  async proxyRequest(
    serviceName: keyof typeof this.services,
    path: string,
    method: string,
    body?: any,
    headers?: any,
    query?: any,
    rawRequest?: any,
  ): Promise<any> {
    const serviceUrl = this.services[serviceName];
    
    if (!serviceUrl) {
      throw new HttpException(
        `Service ${serviceName} is not configured`,
        HttpStatus.BAD_GATEWAY,
      );
    }

    try {
      const url = `${serviceUrl}${path}`;
      console.log(`[Gateway Service] Proxying to ${serviceName}: ${method} ${url}`);
      const hdrs = headers || {};
      const contentType = hdrs['Content-Type'] || hdrs['content-type'];
      const isMultipart = typeof contentType === 'string' && contentType.includes('multipart/form-data');

      console.log(`[Gateway Service] Headers being sent:`, Object.keys(hdrs));
      if (hdrs.Authorization) {
        console.log(`[Gateway Service] Authorization header present:`, hdrs.Authorization.substring(0, 30) + '...');
      }

      const config: any = {
        method,
        url,
        headers: {
          ...hdrs, // preserve incoming headers (including multipart boundary)
        },
      };

      if (query) {
        config.params = query;
      }

      if (isMultipart && rawRequest) {
        // Forward the raw request stream for multipart/form-data
        config.data = rawRequest;
        config.maxContentLength = Infinity;
        config.maxBodyLength = Infinity;
      } else if (body !== undefined) {
        config.data = body;
      }

      const response = await firstValueFrom(this.httpService.request(config));
      return response.data;
    } catch (error: any) {
      console.error(`[Gateway Service] Error proxying to ${serviceName}:`, error.message);
      if (error.response) {
        console.error(`[Gateway Service] Response status: ${error.response.status}`, error.response.data);
        throw new HttpException(
          error.response.data || error.message,
          error.response.status || HttpStatus.BAD_GATEWAY,
        );
      }
      throw new HttpException(
        `Service ${serviceName} is unavailable: ${error.message}`,
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}

