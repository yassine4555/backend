import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema()
export class Product {
    @Prop({ required: true })
    name: string;

    @Prop()
    description: string;

    @Prop({ required: true })
    price: number;

    @Prop({ default: 'EUR' })
    currency: string;

    @Prop({ required: true })
    category: string; // 'Mobility', 'Tech', 'Wellness', 'Clothes'

    @Prop()
    imageUrl: string;

    @Prop()
    affiliateLink: string;

    @Prop()
    source: string; // e.g., 'Amazon', 'MedicalShop'
}

export const ProductSchema = SchemaFactory.createForClass(Product);
