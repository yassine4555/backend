import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Place, PlaceDocument } from './schemas/place.schema';

@Injectable()
export class PlacesService {
    constructor(@InjectModel(Place.name) private placeModel: Model<PlaceDocument>) { }

    async create(createPlaceDto: any): Promise<Place> {
        const createdPlace = new this.placeModel(createPlaceDto);
        return createdPlace.save();
    }

    async findAll(): Promise<Place[]> {
        return this.placeModel.find().exec();
    }

    async findOne(id: string): Promise<Place | null> {
        return this.placeModel.findById(id).exec();
    }

    async update(id: string, updatePlaceDto: any): Promise<Place | null> {
        return this.placeModel.findByIdAndUpdate(id, updatePlaceDto, { new: true }).exec();
    }

    async remove(id: string): Promise<Place | null> {
        return this.placeModel.findByIdAndDelete(id).exec();
    }

    async findNearby(lat: number, lon: number, maxDistance: number = 5000): Promise<Place[]> {
        return this.placeModel.find({
            location: {
                $near: {
                    $geometry: { type: 'Point', coordinates: [lon, lat] },
                    $maxDistance: maxDistance,
                },
            },
        }).exec();
    }
}
