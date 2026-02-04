import { Controller, Get, Post, Put, Body, Param, UseGuards, Query, NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { PayOrderDto } from './dto/pay-order.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';
import { User } from '../common/decorators/user.decorator';
import { OrderDocument } from './schemas/order.schema';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('create')
  @UseGuards(JwtAuthGuard)
  async create(@Body() createOrderDto: CreateOrderDto, @User() user: any) {
    try {
      console.log('[Orders Controller] Creating order for user:', user.id);
      console.log('[Orders Controller] Order data:', JSON.stringify(createOrderDto, null, 2));
      const result = await this.ordersService.create(createOrderDto, user.id);
      console.log('[Orders Controller] Order created successfully');
      return result;
    } catch (error: any) {
      console.error('[Orders Controller] Error creating order:', error);
      console.error('[Orders Controller] Error message:', error.message);
      console.error('[Orders Controller] Error stack:', error.stack);
      throw error;
    }
  }

  @Get('newOrderForCurrentUser')
  @UseGuards(JwtAuthGuard)
  async getNewOrderForCurrentUser(@User() user: any) {
    const order = await this.ordersService.getNewOrderForCurrentUser(user.id);
    if (!order) {
      // Return null or empty object - don't throw 404 as this is a valid state
      return null;
    }
    return order;
  }

  @Put('pay')
  @UseGuards(JwtAuthGuard)
  async pay(@Body() payOrderDto: PayOrderDto, @User() user: any) {
    const order = await this.ordersService.pay(payOrderDto.paymentId, user.id);
    // OrderDocument has _id property from mongoose Document
    const orderId = (order as OrderDocument)._id?.toString() || (order as any).id;
    return {
      orderId,
    };
  }

  @Get('allstatus')
  @UseGuards(JwtAuthGuard)
  async getAllStatuses() {
    return this.ordersService.getAllStatuses();
  }

  @Get('track/:orderId')
  @UseGuards(JwtAuthGuard)
  async track(@Param('orderId') orderId: string, @User() user: any) {
    try {
      console.log('[Orders Controller] Tracking order:', orderId, 'for user:', user.id);
      const result = await this.ordersService.track(orderId, user);
      const orderIdFound = (result as any)?._id || (result as any)?.id;
      console.log('[Orders Controller] Order found:', orderIdFound);
      return result;
    } catch (error: any) {
      console.error('[Orders Controller] Error tracking order:', error);
      throw error;
    }
  }

  @Get(':status?')
  @UseGuards(JwtAuthGuard)
  async findAll(@Param('status') status: string | undefined, @User() user: any) {
    // Handle empty string status (from trailing slash like /orders/)
    if (status === '') {
      status = undefined;
    }
    
    // Only match if status is a valid order status, not an ID
    // This prevents /orders/1 from being treated as a status
    const validStatuses = ['NEW', 'PAYED', 'SHIPPED', 'CANCELED', 'REFUNDED'];
    if (status && !validStatuses.includes(status.toUpperCase())) {
      // If it looks like an ID (all digits or MongoDB ObjectId format), return 404
      if (/^[0-9a-fA-F]{24}$/.test(status) || /^\d+$/.test(status)) {
        throw new NotFoundException('Order not found. Use /api/orders/track/:orderId to track an order.');
      }
    }
    return this.ordersService.findAll(status, user);
  }
}

