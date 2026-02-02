import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AuthDto } from './dto/auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly jwt: JwtService
  ) { }
  async create(authDto: AuthDto) {
    try {
      const { username, password } = authDto
      const findUser = await this.prisma.users.findFirst({ where: { username } })
      if (!findUser) {
        return {
          success: false,
          message: `Akun tidak terdaftar`,
          data: null
        }
      }

      const isTruePassword = await this.bcrypt.comparePassword(password, findUser.password)
      if (!isTruePassword) {
        return {
          success: false,
          message: `Kata sandi tidak sesuai`,
          data: null
        }
      }

      const token = this.jwt.sign(
        {
          uuid: findUser.uuid, role: findUser.role
        });

      return {
        success: true,
        message: 'Login berhasil',
        data: { token, role: findUser.role }
      }

    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }
}
