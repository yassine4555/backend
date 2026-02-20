import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PostDocument = Post & Document;

@Schema()
export class Comment {
    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    author: Types.ObjectId;

    @Prop({ required: true })
    content: string;

    @Prop({ default: Date.now })
    createdAt: Date;

    @Prop({ type: [{ type: Object }], default: [] })
    replies: Comment[]; // Recursive structure for nested comments
}

@Schema({ timestamps: true })
export class Post {
    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    author: Types.ObjectId;

    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    content: string;

    @Prop({ enum: ['Article', 'Question', 'Discussion'], default: 'Discussion' })
    type: string;

    @Prop({ type: [String], default: [] })
    tags: string[];

    @Prop({ default: 0 })
    upvotes: number;

    @Prop({ default: 0 })
    downvotes: number;

    @Prop({ type: [SchemaFactory.createForClass(Comment)], default: [] })
    comments: Comment[];
}

export const PostSchema = SchemaFactory.createForClass(Post);
