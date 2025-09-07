import { Controller, Post, Body, Get, Param, Put, NotFoundException } from '@nestjs/common';
import { StoresService } from './stores.service';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity'; // make sure the path is correct

@Controller('stores')
export class StoresController {
  constructor(
    private readonly storesService: StoresService,
    private readonly usersService: UsersService,
  ) {}

  @Post()
  async create(
    @Body('name') name: string,
    @Body('address') address: string,
    @Body('ownerId') ownerId?: number,
  ) {
    let owner: User | undefined = undefined; // ✅ explicitly typed
    if (ownerId) {
      const foundOwner = await this.usersService.findById(ownerId);
      if (!foundOwner) throw new NotFoundException(`Owner with ID ${ownerId} not found`);
      owner = foundOwner;
    }
    return this.storesService.createStore(name, address, owner);
  }

  @Get(':id')
  async findById(@Param('id') id: number) {
    const store = await this.storesService.findById(id);
    if (!store) throw new NotFoundException(`Store with ID ${id} not found`);
    return store;
  }

  @Put(':id/owner')
  async assignOwner(
    @Param('id') id: number,
    @Body('ownerId') ownerId: number,
  ) {
    const owner = await this.usersService.findById(ownerId);
    if (!owner) throw new NotFoundException(`Owner with ID ${ownerId} not found`);

    return this.storesService.assignOwner(id, owner);
  }

  @Get()
  async findAll() {
    return this.storesService.findAll();
  }
}
