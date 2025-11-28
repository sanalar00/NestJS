import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-user.DTO';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // POST /users
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto.email, dto.password, dto.status);
  }

  // PUT /users/activate
  @Put('activate')
  activate(@Body() body: any) {
    return this.usersService.activate(body.email, body.password);
  }

  // GET /users/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOneById(id);
  }

  // GET /users/email/:email
  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.usersService.findOneByEmail(email);
  }

  // GET /users/active
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get('active')
  findActive() {
    return this.usersService.findActive();
  }
}
