import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { PlacesService } from './places.service';

@Controller('places')
export class PlacesController {
    constructor(private readonly placesService: PlacesService) { }

    @Post()
    create(@Body() createPlaceDto: any) {
        return this.placesService.create(createPlaceDto);
    }

    @Get()
    findAll() {
        return this.placesService.findAll();
    }

    @Get('nearby')
    findNearby(
        @Query('lat') lat: string,
        @Query('lon') lon: string,
        @Query('distance') distance: string
    ) {
        return this.placesService.findNearby(
            parseFloat(lat),
            parseFloat(lon),
            distance ? parseFloat(distance) : undefined
        );
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.placesService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updatePlaceDto: any) {
        return this.placesService.update(id, updatePlaceDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.placesService.remove(id);
    }
}
