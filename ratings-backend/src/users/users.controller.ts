import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthService } from '../auth/auth.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  async createUser(@Body() body: { email: string; password: string; role: 'admin' | 'owner' | 'user' }) {
    return this.authService.signup(body.email, body.password, body.role);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @Get(':id')
  async findById(@Param('id') id: number) {
    return this.usersService.findById(id);
  }

  @Get('role/:role')
  async findByRole(@Param('role') role: 'admin' | 'owner' | 'user') {
    return this.usersService.findByRole(role);
  }
}
