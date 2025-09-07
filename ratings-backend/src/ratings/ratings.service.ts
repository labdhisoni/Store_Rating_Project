import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';
import { User } from '../users/user.entity';
import { Store } from '../stores/store.entity';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingsRepository: Repository<Rating>,
  ) {}

  async create(score: number, user: User, store: Store): Promise<Rating> {
    if (!store) throw new NotFoundException('Store not found');
    if (!user) throw new NotFoundException('User not found');

    const rating = this.ratingsRepository.create({ score, user, store });
    return this.ratingsRepository.save(rating);
  }

  async findByStore(storeId: number): Promise<Rating[]> {
    return this.ratingsRepository.find({
      where: { store: { id: storeId } },
      relations: ['user', 'store'],
    });
  }

  async findByUser(userId: number): Promise<Rating[]> {
    return this.ratingsRepository.find({
      where: { user: { id: userId } },
      relations: ['user', 'store'],
    });
  }

  async countRatings(): Promise<number> {
    return this.ratingsRepository.count();
  }

  async findAll(): Promise<Rating[]> {
    return this.ratingsRepository.find({ relations: ['user', 'store'] });
  }
}
