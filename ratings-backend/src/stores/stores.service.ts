import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './store.entity';
import { User } from '../users/user.entity';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storesRepository: Repository<Store>,
  ) {}

  async createStore(name: string, address: string, owner?: User): Promise<Store> {
    const store = this.storesRepository.create({ name, address, owner });
    return this.storesRepository.save(store);
  }

  async findById(id: number): Promise<Store> {
    const store = await this.storesRepository.findOne({
      where: { id },
      relations: ['owner', 'ratings'],
    });
    if (!store) throw new NotFoundException('Store not found');
    return store;
  }

  async assignOwner(storeId: number, owner: User): Promise<Store> {
    const store = await this.findById(storeId);
    store.owner = owner;
    return this.storesRepository.save(store);
  }

  async countStores(): Promise<number> {
    return this.storesRepository.count();
  }

  async findAll(): Promise<Store[]> {
    return this.storesRepository.find({ relations: ['owner', 'ratings'] });
  }
}
