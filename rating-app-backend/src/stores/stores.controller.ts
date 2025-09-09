// src/stores/stores.controller.ts

import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { Store } from '../entities/store.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RatingsService } from '../ratings/ratings.service';

@Controller('stores')
export class StoresController {
  constructor(
    private storesService: StoresService,
    private ratingsService: RatingsService,
  ) {}

  @Roles('store_owner')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  async create(@Body() createStoreDto: CreateStoreDto, @Request() req): Promise<Store> {
    const userId = req.user.id;
    return this.storesService.create(createStoreDto, userId);
  }

  // This route is now public, without any guards.
  @Get()
  async findAll(): Promise<any[]> {
    const stores = await this.storesService.findAll();
    const storesWithRating = await Promise.all(
      stores.map(async (store) => {
        const averageRating = await this.ratingsService.findAverageRatingByStoreId(store.id);
        return {
          ...store,
          averageRating: averageRating.toFixed(1),
        };
      }),
    );
    return storesWithRating;
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<any> {
    const store = await this.storesService.findOne(id);
    const averageRating = await this.ratingsService.findAverageRatingByStoreId(id);
    const ratings = await this.ratingsService.findAllForStore(id);
    
    return {
      ...store,
      averageRating: averageRating.toFixed(1),
      ratings: ratings.map(rating => ({
        id: rating.id,
        rating: rating.rating,
        user: rating.user.email,
        created_at: rating.created_at,
      })),
    };
  }
}