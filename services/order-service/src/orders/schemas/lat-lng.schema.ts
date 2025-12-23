import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ _id: false })
export class LatLng {
  @Prop({ required: true })
  lat: string;

  @Prop({ required: true })
  lng: string;
}

export const LatLngSchema = SchemaFactory.createForClass(LatLng);

