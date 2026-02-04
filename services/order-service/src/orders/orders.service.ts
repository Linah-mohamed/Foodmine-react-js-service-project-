import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '../constants/orderStatus';

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Order.name) private orderModel: Model<OrderDocument>) {}

  async create(createOrderDto: CreateOrderDto, userId: string): Promise<Order> {
    try {
      console.log('[Orders Service] Creating order for userId:', userId);
      console.log('[Orders Service] Order DTO:', JSON.stringify(createOrderDto, null, 2));
      
      // Delete any existing NEW order for this user
      await this.orderModel.deleteOne({ user: userId, status: OrderStatus.NEW }).exec();

      const order = new this.orderModel({
        ...createOrderDto,
        user: userId,
        status: OrderStatus.NEW,
      });

      console.log('[Orders Service] Order document created, saving...');
      const savedOrder = await order.save();
      console.log('[Orders Service] Order saved successfully:', savedOrder.id);
      return savedOrder;
    } catch (error: any) {
      console.error('[Orders Service] Error in create method:', error);
      console.error('[Orders Service] Error message:', error.message);
      console.error('[Orders Service] Error name:', error.name);
      if (error.errors) {
        console.error('[Orders Service] Validation errors:', JSON.stringify(error.errors, null, 2));
      }
      throw error;
    }
  }

  async getNewOrderForCurrentUser(userId: string): Promise<Order | null> {
    return this.orderModel.findOne({ user: userId, status: OrderStatus.NEW }).exec();
  }

  async pay(paymentId: string, userId: string): Promise<OrderDocument> {
    const order = await this.orderModel
      .findOne({ user: userId, status: OrderStatus.NEW })
      .exec();

    if (!order) {
      throw new NotFoundException('No new order found for this user');
    }

    order.paymentId = paymentId;
    order.status = OrderStatus.PAYED;
    order.paidAt = new Date();

    return order.save();
  }

  async track(orderId: string, user: any): Promise<Order> {
    const order = await this.orderModel.findById(orderId).exec();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (!user.isAdmin && order.user.toString() !== user.id) {
      throw new ForbiddenException('You are not authorized to view this order');
    }

    return order;
  }

  async findAll(status: string | undefined, user: any): Promise<Order[]> {
    const query: any = {};

    if (status) {
      query.status = status;
    }

    if (!user.isAdmin) {
      query.user = user.id;
    }

    return this.orderModel.find(query).sort({ createdAt: -1 }).exec();
  }

  async getAllStatuses(): Promise<string[]> {
    return Object.values(OrderStatus);
  }
}

