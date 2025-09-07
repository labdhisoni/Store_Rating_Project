export class CreateUserDto {
  email: string;
  password: string;
  role?: string; // optional → defaults to 'user'
}
