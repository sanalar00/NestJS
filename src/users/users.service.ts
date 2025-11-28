import { Repository } from 'typeorm';
import { Users } from './users.entity';
import { InternalServerErrorException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
constructor(@InjectRepository(Users) private usersRepository: Repository<Users>)
{}

async create(email: string, password: string, status: string): Promise<Users> {
try {
const user = this.usersRepository.create({ email, password ,status });
await this.usersRepository.save(user);
return user;
} catch (error) {
console.error("Error during save operation:", error);
throw new InternalServerErrorException("Failed to save the user");
}
}
}