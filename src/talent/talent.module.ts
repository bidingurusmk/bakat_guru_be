import { Module } from '@nestjs/common';
import { TalentService } from './talent.service';
import { TalentController } from './talent.controller';
import { UuidService } from 'src/uuid/uuid.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [TalentController],
  providers: [TalentService, UuidService],
  imports:[PrismaModule]
})
export class TalentModule { }
