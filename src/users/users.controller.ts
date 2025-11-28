import {Controller,Get, Post, Put,Delete, Body, Param,Query,Headers,} from '@nestjs/common';
import { CreateUserDto } from './create-user.DTO';


@Controller('users')
export class UsersController {
  private users = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  @Get()
  getAllUsers(@Query('status') status?: string) {
    if (status) {
      return this.users.filter((user) => user.status === status);
    }
    return this.users;
  }

  @Get('/:id')
  GetUserById(@Param('id') id: number) {
   return this.users.find((u) => u.id === Number(id));
    //return user || { message: `User with ID ${id} not found` };
  }

  @Post()
  create(@Body() newUser: CreateUserDto, @Headers('authorization') authHeader: string) {
    console.log('Authorization header:', authHeader);

    const id = this.users.length + 1;
    const user = { id, status: 'inactive', ...newUser };

    this.users.push(user);

    return {
      message: 'User created successfully',
      user,
    };
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() updatedData: CreateUserDto) {
    const userIndex = this.users.findIndex((u) => u.id === id);
    if (userIndex === -1) {
      return { message: `User with ID ${id} not found` };
    }

    this.users[userIndex] = { ...this.users[userIndex], ...updatedData };
    return {
      message: 'User updated successfully',
      user: this.users[userIndex],
    };
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) {
      return { message: `User with ID ${id} not found` };
    }

    this.users.splice(index, 1);
    return { message: `User with ID ${id} deleted successfully` };
  }

  @Get('active/:status')
  findActive(@Param('status') status: string) {
    const filteredUsers = this.users.filter((u) => u.status === status);
    return filteredUsers.length
      ? filteredUsers
      : { message: `No users found with status "${status}"` };
  }
}
