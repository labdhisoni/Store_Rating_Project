import { Controller, Get, UseGuards } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { StoresService } from '../stores/stores.service';
import { RatingsService } from '../ratings/ratings.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly usersService: UsersService,
    private readonly storesService: StoresService,
    private readonly ratingsService: RatingsService,
  ) {}

  // GET /admin/stats
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get('stats')
  async getStats() {
    const totalUsers = await this.usersService.countUsers();
    const totalStores = await this.storesService.countStores();
    const totalRatings = await this.ratingsService.countRatings();

    return {
      users: totalUsers,
      stores: totalStores,
      ratings: totalRatings,
    };
  }
}
