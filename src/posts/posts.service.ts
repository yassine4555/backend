import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/post.schema';

@Injectable()
export class PostsService {
    constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) { }

    async create(createPostDto: any): Promise<Post> {
        const createdPost = new this.postModel(createPostDto);
        return createdPost.save();
    }

    async findAll(): Promise<Post[]> {
        return this.postModel.find().populate('author', 'profile.name').exec();
    }

    async findOne(id: string): Promise<Post | null> {
        return this.postModel.findById(id).populate('author', 'profile.name').exec();
    }

    async addComment(postId: string, comment: any): Promise<Post | null> {
        const post = await this.postModel.findById(postId);
        if (!post) return null;
        post.comments.push(comment);
        return post.save();
    }

    async vote(postId: string, type: 'up' | 'down'): Promise<Post | null> {
        const update = type === 'up' ? { $inc: { upvotes: 1 } } : { $inc: { downvotes: 1 } };
        return this.postModel.findByIdAndUpdate(postId, update, { new: true }).exec();
    }

    async remove(id: string): Promise<Post | null> {
        return this.postModel.findByIdAndDelete(id).exec();
    }
}
