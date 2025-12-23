import {
  Controller,
  All,
  Req,
  Res,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { GatewayService } from './gateway.service';

@Controller()
export class GatewayController {
  constructor(private readonly gatewayService: GatewayService) {}

  // =========================
  // FOODS
  // =========================
  @All('api/foods')
  @HttpCode(HttpStatus.OK)
  async routeFoods(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // food-service is mounted with global prefix /api + controller /foods -> /api/foods
      const path = req.path; // keep /api/foods
      const headers = this.extractHeaders(req);

      const result = await this.gatewayService.proxyRequest(
        'foods',
        path,
        req.method,
        body,
        headers,
        query,
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  @All('api/foods/:path*')
  @HttpCode(HttpStatus.OK)
  async routeFoodsWithPath(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // keep full /api/foods/... path
      const path = req.path;
      const headers = this.extractHeaders(req);

      const result = await this.gatewayService.proxyRequest(
        'foods',
        path,
        req.method,
        body,
        headers,
        query,
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  // =========================
  // ORDERS
  // =========================
  @All('api/orders')
  @HttpCode(HttpStatus.OK)
  async routeOrders(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // /api/orders -> /orders
      const path = req.path.replace(/^\/api\/orders$/, '/orders');
      const headers = this.extractHeaders(req);

      console.log(`[Gateway] Routing order request: ${req.method} ${req.path} -> ${path}`);

      const result = await this.gatewayService.proxyRequest(
        'orders',
        path,
        req.method,
        body,
        headers,
        query,
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  @All('api/orders/:path*')
  @HttpCode(HttpStatus.OK)
  async routeOrdersWithPath(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // /api/orders/... -> /orders/...
      const path = req.path.replace(/^\/api\/orders/, '/orders');
      const headers = this.extractHeaders(req);

      console.log(`[Gateway] Routing order request with path: ${req.method} ${req.path} -> ${path}`);

      const result = await this.gatewayService.proxyRequest(
        'orders',
        path,
        req.method,
        body,
        headers,
        query,
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  // =========================
  // USERS 
  // =========================
  @All('api/users')
  @HttpCode(HttpStatus.OK)
  async routeUsers(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // /api/users/... -> /users/...
      const path = req.path.replace('/api/users', '/users');
      const headers = this.extractHeaders(req);

      console.log(`[Gateway] Routing user request: ${req.method} ${req.path} -> ${path}`);

      const result = await this.gatewayService.proxyRequest(
        'users',
        path,
        req.method,
        body,
        headers,
        query,
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  @All('api/users/:path*')
  @HttpCode(HttpStatus.OK)
  async routeUsersWithPath(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // /api/users/... -> /users/...
      const path = req.path.replace('/api/users', '/users');
      const headers = this.extractHeaders(req);

      console.log(`[Gateway] Routing user request with path: ${req.method} ${req.path} -> ${path}`);

      const result = await this.gatewayService.proxyRequest(
        'users',
        path,
        req.method,
        body,
        headers,
        query,
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  // =========================
  // UPLOAD
  // =========================
  @All('api/upload')
  @All('api/upload/:path*')
  @HttpCode(HttpStatus.OK)
  async routeUpload(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // /api/upload/... -> /upload/...
      const path = req.path.replace('/api/upload', '/upload');
      const headers = this.extractHeaders(req);

      const result = await this.gatewayService.proxyRequest(
        'upload',
        path,
        req.method,
        body,
        headers,
        query,
        req, // pass raw request for multipart/form-data
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  // =========================
  // UPLOADS STATIC
  // =========================
  @All('uploads/:path*')
  @HttpCode(HttpStatus.OK)
  async routeUploads(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // Proxy static uploads through upload-service
      const path = req.path; // /uploads/...
      const headers = this.extractHeaders(req);

      const result = await this.gatewayService.proxyRequest(
        'upload',
        path,
        req.method,
        body,
        headers,
        query,
        req, // forward raw request for static assets
      );

      return res.status(HttpStatus.OK).send(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  // =========================
  // CHAT 
  // =========================
  @All('api/chat')
  @All('api/chat/:path*')
  @HttpCode(HttpStatus.OK)
  async routeChat(
    @Req() req: Request,
    @Res() res: Response,
    @Body() body: any,
    @Query() query: any,
  ) {
    try {
      // Chat service has global prefix 'api', so forward path as-is
      const path = req.path; // Keep /api/chat as-is
      const headers = this.extractHeaders(req);

      const result = await this.gatewayService.proxyRequest(
        'chat',
        path,
        req.method,
        body,
        headers,
        query,
      );

      return res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      const status = error.status || HttpStatus.BAD_GATEWAY;
      return res.status(status).json({ message: error.message || 'Internal server error', statusCode: status });
    }
  }

  // =========================
  // Headers Forwarding
  // =========================
  private extractHeaders(req: Request): any {
    const headers: any = {};

    // Express lowercases all header names, so Authorization becomes authorization
    const authHeader = req.headers.authorization || (req.headers as any).Authorization;

    const accessToken =
      (req.headers as any).access_token ||
      (req.headers as any)['access_token'] ||
      (req.headers as any)['access-token'];

    if (authHeader) {
      headers.Authorization = authHeader;
      console.log('[Gateway] Found Authorization header:', authHeader.substring(0, 30) + '...');
    } else if (accessToken) {
      const token = accessToken as string;
      headers.Authorization = token.startsWith('Bearer ')
        ? token
        : `Bearer ${token}`;
      console.log('[Gateway] Transformed access_token to Authorization header:', headers.Authorization.substring(0, 30) + '...');
    } else {
      console.log('[Gateway] No authorization header found. Available headers:', Object.keys(req.headers).filter(k => k.toLowerCase().includes('auth') || k.toLowerCase().includes('token')));
    }

    // Forward content-type
    if (req.headers['content-type']) {
      headers['Content-Type'] = req.headers['content-type'];
    }

    return headers;
  }
}
