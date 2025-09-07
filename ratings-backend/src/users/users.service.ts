import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  // ✅ Create a new user
  async create(
    email: string,
    password: string,
    role: 'user' | 'owner' | 'admin',
  ): Promise<User> {
    const user = this.usersRepository.create({ email, password, role });
    return this.usersRepository.save(user);
  }

  // ✅ Find user by email
  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  // ✅ Find user by ID
  async findById(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  // ✅ Get all users
  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  // ✅ Find users by role with proper type narrowing
  async findByRole(role: string): Promise<User[]> {
    if (role !== 'user' && role !== 'owner' && role !== 'admin') {
      throw new Error(`Invalid role: ${role}`);
    }
    return this.usersRepository.find({ where: { role } });
  }

  // ✅ Count users
  async countUsers(): Promise<number> {
    return this.usersRepository.count();
  }
}
