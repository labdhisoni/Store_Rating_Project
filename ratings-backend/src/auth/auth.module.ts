import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET, // Read from .env file
      signOptions: { expiresIn: '1h' }, // Token valid for 1 hour
    }),
  ],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
