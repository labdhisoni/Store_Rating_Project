import { Controller, Post, Body, Get, Param, NotFoundException } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { UsersService } from '../users/users.service';
import { StoresService } from '../stores/stores.service';

@Controller('ratings')
export class RatingsController {
  constructor(
    private readonly ratingsService: RatingsService,
    private readonly usersService: UsersService,
    private readonly storesService: StoresService,
  ) {}

  // Create a rating
  @Post()
  async create(
    @Body('score') score: number,
    @Body('userId') userId: number,
    @Body('storeId') storeId: number,
  ) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException(`User with ID ${userId} not found`);

    const store = await this.storesService.findById(storeId);
    if (!store) throw new NotFoundException(`Store with ID ${storeId} not found`);

    return this.ratingsService.create(score, user, store);
  }

  @Get('store/:id')
  async findByStore(@Param('id') storeId: number) {
    return this.ratingsService.findByStore(storeId);
  }

  @Get('user/:id')
  async findByUser(@Param('id') userId: number) {
    return this.ratingsService.findByUser(userId);
  }
}
