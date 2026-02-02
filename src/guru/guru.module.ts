import { Module } from '@nestjs/common';
import { GuruService } from './guru.service';
import { GuruController } from './guru.controller';
import { UuidService } from 'src/uuid/uuid.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [GuruController],
  providers: [GuruService, UuidService, BcryptService],
  imports:[PrismaModule]
})
export class GuruModule { }
