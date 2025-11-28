import { ObjectId, Repository } from 'typeorm';
import { Users } from './users.entity';
import { InternalServerErrorException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Logger } from '@nestjs/common';


@Injectable()
export class UsersService {
    private readonly logger = new Logger(UsersService.name);
constructor(@InjectRepository(Users) private usersRepository: Repository<Users>)
{}

async create(email: string, password: string, status: string): Promise<Users> {
try {
    const user = this.usersRepository.create({ email, password ,status , active: false, });
    await this.usersRepository.save(user);
return (user);

} catch (error) {
    console.error("Error during save operation:", error);
    throw new InternalServerErrorException("Failed to save the user");
}
}

// FIND ALL
  findAll(): Promise<Users[]> {
    return this.usersRepository.find();
  }

  // FIND BY ID
  /*findOneById(id: string): Promise<Users | null> {
    return this.usersRepository.findOneBy({
      id: new ObjectId(id),
    });
  } */


  async findOneById(id: string): Promise<Users | null> {
  const user = await this.usersRepository.findOneBy({
    id: new ObjectId(id),
  });

  this.logger.log(`User fetched: ${id}`);

  return user;
}



  // FIND BY EMAIL
  findOneByEmail(email: string): Promise<Users | null> {
    return this.usersRepository.findOneBy({ email });
  }

  // FIND ACTIVE USERS
  findActive(): Promise<Users[]> {
    return this.usersRepository.find({
      where: { active: true },
    });
  }

  // PARTIAL UPDATE
  async update(id: string, dto: Partial<Users>): Promise<Users | null> {
    await this.usersRepository.update(
      { id: new ObjectId(id) },
      { ...dto },
    );
    return this.findOneById(id);
  }

  // DELETE
  async remove(id: string): Promise<Users> {
    const user = await this.findOneById(id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return this.usersRepository.remove(user);
  }

  // ACTIVATE ACCOUNT
  async activate(email: string, password: string): Promise<Users | null> {
    const user = await this.findOneByEmail(email);

    if (!user) return null;
    if (user.password !== password) return null;

    user.active = true;
    return this.usersRepository.save(user);
  }














}






