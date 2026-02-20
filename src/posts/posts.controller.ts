import { Controller, Get, Post, Body, Param, Delete, Patch } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) { }

    @Post()
    create(@Body() createPostDto: any) {
        return this.postsService.create(createPostDto);
    }

    @Get()
    findAll() {
        return this.postsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.postsService.findOne(id);
    }

    @Post(':id/comments')
    addComment(@Param('id') id: string, @Body() comment: any) {
        return this.postsService.addComment(id, comment);
    }

    @Patch(':id/vote')
    vote(@Param('id') id: string, @Body('type') type: 'up' | 'down') {
        return this.postsService.vote(id, type);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.postsService.remove(id);
    }
}
