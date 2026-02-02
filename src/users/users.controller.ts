import { Controller, Get, Post, Body, Param, Delete, Query, UseGuards, UsePipes, ValidationPipe, Request, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { BasicGuard } from 'src/helper/basic-auth';
import FormatValidation from 'src/helper/validation-format';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard, Roles } from 'src/helper/roles-guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  @UseGuards(BasicGuard)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @UseGuards(AuthGuard(`jwt`), RoleGuard)
  @Roles(`ADMIN`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  findAll(@Query() query: QueryUserDto) {
    return this.usersService.findAll(query);
  }

  @Get('me')
  @UseGuards(AuthGuard(`jwt`))
  findMe(@Request() req) {
    const id = req.user.uuid
    return this.usersService.findOne(id);
  }

  @Get(':id')
  @UseGuards(AuthGuard(`jwt`), RoleGuard)
  @Roles(`ADMIN`)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Put('me')
  @UseGuards(AuthGuard(`jwt`))
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  updateMe(@Body() updateUserDto: UpdateUserDto, @Request() req) {
    const id = req.user.uuid
    return this.usersService.update(id, updateUserDto);
  }

  @Put(':id')
  @UseGuards(AuthGuard(`jwt`), RoleGuard)
  @Roles(`ADMIN`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard(`jwt`), RoleGuard)
  @Roles(`ADMIN`)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
