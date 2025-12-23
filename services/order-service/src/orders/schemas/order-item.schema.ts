import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MongooseSchema } from 'mongoose';

@Schema({ _id: false })
export class OrderItem {
  @Prop({ type: MongooseSchema.Types.Mixed, required: true })
  food: any;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  quantity: number;
}

export const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

