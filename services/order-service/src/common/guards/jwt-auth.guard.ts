import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    
    // Debug: Log all headers related to authorization
    console.log('[JWT Guard] All request headers:', Object.keys(request.headers));
    console.log('[JWT Guard] req.headers.authorization:', request.headers.authorization);
    console.log('[JWT Guard] req.headers.Authorization:', (request.headers as any).Authorization);
    
    const authHeader = request.headers.authorization || (request.headers as any).Authorization;

    if (!authHeader) {
      console.log('[JWT Guard] No authorization header found. Available headers:', Object.keys(request.headers).filter(k => k.toLowerCase().includes('auth') || k.toLowerCase().includes('token')));
      console.log('[JWT Guard] Full headers object:', JSON.stringify(request.headers, null, 2));
      throw new UnauthorizedException('Missing authorization header');
    }

    console.log('[JWT Guard] Authorization header value (first 50 chars):', authHeader.substring(0, 50));

    if (!authHeader.startsWith('Bearer ')) {
      console.log('[JWT Guard] Authorization header does not start with Bearer. Full value:', authHeader);
      throw new UnauthorizedException('Invalid authorization header format. Expected: Bearer <token>');
    }

    const token = authHeader.substring(7);
    console.log('[JWT Guard] Extracted token (first 50 chars):', token.substring(0, 50));

    try {
      // Use jsonwebtoken directly (same library as user service) to ensure consistency
      // IMPORTANT: Must match the JWT_SECRET used in user-service
      const secret = process.env.JWT_SECRET || 'your-secret-key';
      console.log('[JWT Guard] Using JWT_SECRET (first 15 chars):', secret.substring(0, 15) + '...');
      console.log('[JWT Guard] JWT_SECRET length:', secret.length);
      console.log('[JWT Guard] JWT_SECRET full value (JSON):', JSON.stringify(secret));
      console.log('[JWT Guard] JWT_SECRET bytes:', Buffer.from(secret).toString('hex'));
      
      // Try to decode without verification first to see the payload
      const decoded = jwt.decode(token);
      console.log('[JWT Guard] Decoded token (without verification):', JSON.stringify(decoded, null, 2));
      
      // Use jsonwebtoken directly instead of JwtService for consistency with user service
      const payload = jwt.verify(token, secret) as any;

      console.log('[JWT Guard] Token verified successfully!');
      console.log('[JWT Guard] Token payload:', JSON.stringify(payload, null, 2));
      console.log('[JWT Guard] User ID:', payload.id);
      console.log('[JWT Guard] User email:', payload.email);
      console.log('[JWT Guard] User isAdmin:', payload.isAdmin);
      
      request.user = payload;
      return true;
    } catch (error: any) {
      console.error('[JWT Guard] ========== TOKEN VERIFICATION FAILED ==========');
      console.error('[JWT Guard] Error message:', error.message);
      console.error('[JWT Guard] Error name:', error.name);
      console.error('[JWT Guard] Error stack:', error.stack);
      console.error('[JWT Guard] Token (first 100 chars):', token.substring(0, 100));
      console.error('[JWT Guard] ================================================');
      throw new UnauthorizedException(`Invalid token: ${error.message}`);
    }
  }
}

