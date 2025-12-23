import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { OrderItem, OrderItemSchema } from './order-item.schema';
import { LatLng, LatLngSchema } from './lat-lng.schema';
import { OrderStatus } from '../../constants/orderStatus';

export type OrderDocument = Order & Document;

@Schema({
  timestamps: true,
  toJSON: {
    transform: (doc, ret: any) => {
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
    },
  },
})
export class Order {
  @Prop({ required: true })
  user: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  address: string;

  @Prop({ type: LatLngSchema, required: true })
  addressLatLng: LatLng;

  @Prop({ required: true })
  totalPrice: number;

  @Prop({ type: [OrderItemSchema], required: true })
  items: OrderItem[];

  @Prop({ enum: OrderStatus, default: OrderStatus.NEW })
  status: OrderStatus;

  @Prop()
  paymentId?: string;

  @Prop()
  paidAt?: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);

