import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { JWTStrategy } from 'src/helper/jwt.strategy';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JWTStrategy, BcryptService],
  imports: [
    PrismaModule,
    ConfigModule,
    PassportModule.register({defaultStrategy: `jwt`}),
    JwtModule.register({
      secret: process.env.JWT_SECRET || `secret-word`,
      signOptions: { expiresIn: process.env.JWT_EXPIRATION || `1d` },
    })
  ]
})
export class AuthModule {}
