import { ObjectId, Repository, LessThan, MoreThanOrEqual, Like, Between } from 'typeorm';
import { Users } from './users.entity';
import { InternalServerErrorException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Logger } from '@nestjs/common';
import { CreateUserDto } from './create-user.DTO';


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



async findUsersByRole(role: string) {
          return await this.usersRepository.find({
            select: role === 'admin' ? ['id', 'email', 'role', 'createdAt', 'updatedAt'] : ['id', 'email']
          });
        }


 async findInactiveUsers() {
          const sixMonthsAgo = new Date();
          sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
          return await this.usersRepository.find({
            where: { updatedAt: LessThan(sixMonthsAgo) }
          });
        }


 async findUsersByDomain(domain: string) {
          return await this.usersRepository.find({ where: { email: Like(`%@${domain}`) } });
        }

    
 async findRecentUsers() {
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          return await this.usersRepository.find({ where: { createdAt: MoreThanOrEqual(sevenDaysAgo) } });
        }


async countUsersByRole() {
          // Use QueryBuilder to group and count roles in a DB-agnostic way
          return await this.usersRepository.createQueryBuilder('user')
            .select('user.role', 'role')
            .addSelect('COUNT(user.id)', 'count')
            .groupBy('user.role')
            .getRawMany();
        }


async findUsersByDateRange(startDate: Date, endDate: Date) {
          return await this.usersRepository.find({ where: { createdAt: Between(startDate, endDate) } });
        }


async findRecentUsersLimit(limit: number): Promise<Users[]> {
          return await this.usersRepository.find({
            order: { createdAt: 'DESC' },
            take: limit,
          });
        }


async calculateAverageTimeBetweenCreateAndUpdate(): Promise<number> {
          // Fallback to in-memory calculation to avoid DB-specific aggregation
          const users = await this.usersRepository.find();
          const diffs = users
            .filter(u => u.createdAt && u.updatedAt)
            .map(u => (u.updatedAt.getTime() - u.createdAt.getTime()) / (1000 * 60 * 60 * 24));

          if (diffs.length === 0) return 0;
          const sum = diffs.reduce((s, v) => s + v, 0);
          return sum / diffs.length;
        }



async findPaginatedUsers(page: number, limit: number) {
    return await this.usersRepository.find({ 
    skip: (page - 1) * limit, 
    take: limit });
  }

        

async findSortedUsers() {
          return await this.usersRepository.find({ order: { createdAt: 'DESC' } });
        }
     

async findUsersWithMultipleSorting(): Promise<Users[]> {
          return await this.usersRepository.find({
            order: { role: 'ASC', createdAt: 'DESC' },
          });
        }
    

   async createUser(userDto: CreateUserDto) {
          const existingUser = await this.usersRepository.findOne({ where: { email: userDto.email } });
          if (existingUser) {
            throw new Error('Un utilisateur avec cet email existe déjà.');
          }
          const user = this.usersRepository.create(userDto);
          return await this.usersRepository.save(user);
        }
   


async updateUser(idUser: string, updateData: any) {
          const existingUser = await this.findOneById(idUser);

          if (!existingUser) {
            throw new Error('Utilisateur non trouvé');
          }

          await this.usersRepository.update({ id: existingUser.id }, { ...updateData, updatedAt: new Date() });
          this.logger.log(`Utilisateur ${existingUser.id} mis à jour : ${JSON.stringify(updateData)}`);
          return this.findOneById(idUser);
        }



  async deactivateOldAccounts(): Promise<void> {
          const oneYearAgo = new Date();
          oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
          await this.usersRepository.createQueryBuilder()
            .update(Users)
            .set({ active: false })
            .where('updatedAt <= :date', { date: oneYearAgo })
            .execute();
        }


async updateUsersRoleByDomain(domain: string, newRole: string) {
          return await this.usersRepository.createQueryBuilder()
            .update(Users)
            .set({ role: newRole })
            .where('email LIKE :pattern', { pattern: `%@${domain}` })
            .execute();
        }




}






