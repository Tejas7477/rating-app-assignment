import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from '../entities/rating.entity';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UsersService } from '../users/users.service';
import { StoresService } from '../stores/stores.service';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingsRepository: Repository<Rating>,
    private usersService: UsersService,
    private storesService: StoresService,
  ) {}

  async create(storeId: string, userId: string, createRatingDto: CreateRatingDto): Promise<Rating> {
    const user = await this.usersService.findOneById(userId);
    if (!user) {
      throw new NotFoundException('User not found.');
    }

    const store = await this.storesService.findOne(storeId);
    if (!store) {
      throw new NotFoundException('Store not found.');
    }

    // Check if a rating already exists for this user and store
    const existingRating = await this.ratingsRepository.findOne({
      where: {
        user: { id: userId },
        store: { id: storeId },
      },
      relations: ['user', 'store'],
    });

    if (existingRating) {
      // If a rating exists, update it
      existingRating.rating = createRatingDto.rating;
      return this.ratingsRepository.save(existingRating);
    } else {
      // Otherwise, create a new one
      const newRating = this.ratingsRepository.create({
        ...createRatingDto,
        user: user,
        store: store,
      });
      return this.ratingsRepository.save(newRating);
    }
  }

  async findAllForStore(storeId: string): Promise<Rating[]> {
    return this.ratingsRepository.find({
      where: { store: { id: storeId } },
      relations: ['user'],
    });
  }

  async findAverageRatingByStoreId(storeId: string): Promise<number> {
    const result = await this.ratingsRepository
      .createQueryBuilder('rating')
      .select('AVG(rating.rating)', 'average')
      .where('rating.storeId = :storeId', { storeId })
      .getRawOne();
      
    return parseFloat(result.average) || 0;
  }
}
