import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { UuidModule } from './uuid/uuid.module';
import { BcryptModule } from './bcrypt/bcrypt.module';
import { AuthModule } from './auth/auth.module';
import { InstansiModule } from './instansi/instansi.module';
import { GuruModule } from './guru/guru.module';
import { KategoriModule } from './kategori/kategori.module';
import { TalentModule } from './talent/talent.module';

@Module({
  imports: [UsersModule, PrismaModule, UuidModule, BcryptModule, AuthModule, InstansiModule, GuruModule, KategoriModule, TalentModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
