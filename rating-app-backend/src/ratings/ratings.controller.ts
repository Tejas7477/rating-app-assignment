import { Controller, Post, Body, Get, Param, UseGuards, Request } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('ratings')
export class RatingsController {
  constructor(private ratingsService: RatingsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post(':storeId')
  async create(
    @Param('storeId') storeId: string,
    @Request() req,
    @Body() createRatingDto: CreateRatingDto,
  ) {
    const userId = req.user.id;
    return this.ratingsService.create(storeId, userId, createRatingDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':storeId')
  async findAllForStore(@Param('storeId') storeId: string) {
    return this.ratingsService.findAllForStore(storeId);
  }
}