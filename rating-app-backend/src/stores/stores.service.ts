import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from '../entities/store.entity';
import { CreateStoreDto } from './dto/create-store.dto';
import { UsersService } from '../users/users.service';
import { User } from '../entities/user.entity';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storesRepository: Repository<Store>,
    private usersService: UsersService,
  ) {}

  async create(createStoreDto: CreateStoreDto, userId: string): Promise<Store> {
    const owner = await this.usersService.findOneById(userId);
    if (!owner || owner.role !== 'store_owner') {
      throw new NotFoundException('Store owner not found.');
    }

    const newStore = this.storesRepository.create({ ...createStoreDto, owner });
    return this.storesRepository.save(newStore);
  }

  async findAll(): Promise<Store[]> {
    return this.storesRepository.find();
  }

  async findOne(id: string): Promise<Store> {
    const store = await this.storesRepository.findOne({
      where: { id },
    });
    if (!store) {
      throw new NotFoundException('Store not found.');
    }
    return store;
  }
}
