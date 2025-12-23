import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FoodDocument = Food & Document;

@Schema({ timestamps: true })
export class Food {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ type: [String], default: [] })
  origins: string[];

  @Prop({ required: true })
  cookTime: string;

  @Prop({ required: true })
  imageUrl: string;

  @Prop({ default: 0 })
  calories: number;

  @Prop({ default: 0 })
  protein: number;

  @Prop({ default: 0 })
  fat: number;

  @Prop({ default: 0 })
  carbs: number;

  @Prop({ default: 0 })
  stars: number;

  @Prop({ default: 0 })
  favorite: number;
}

export const FoodSchema = SchemaFactory.createForClass(Food);

// Transform _id to id in JSON responses
FoodSchema.set('toJSON', {
  transform: function(doc, ret: any) {
    ret.id = ret._id?.toString() || ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

