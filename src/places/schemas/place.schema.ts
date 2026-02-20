import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PlaceDocument = Place & Document;

@Schema()
export class Place {
    @Prop({ required: true })
    name: string;

    @Prop({
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], required: true },
    })
    location: { type: string; coordinates: number[] };

    @Prop({ required: true })
    category: string; // 'Food', 'Health', 'Leisure', 'Transport', 'WC', 'Event'

    @Prop({ required: true, enum: ['Fully', 'Partial', 'None'] })
    accessibilityLevel: string;

    @Prop({ type: [String], default: [] })
    accessibilityFeatures: string[];

    @Prop()
    description: string;

    @Prop()
    address: string;

    @Prop()
    imageUrl: string;
}

export const PlaceSchema = SchemaFactory.createForClass(Place);
PlaceSchema.index({ location: '2dsphere' });
