import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { BasicGuard } from 'src/helper/basic-auth';
import { AuthDto } from './dto/auth.dto';
import FormatValidation from 'src/helper/validation-format';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post()
  @UseGuards(BasicGuard)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  create(@Body() auth: AuthDto) {
    return this.authService.create(auth);
  }
}
