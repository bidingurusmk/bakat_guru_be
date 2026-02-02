import { Controller, Get, Post, Body, Param, Delete, UseGuards, UsePipes, ValidationPipe, Query, Put } from '@nestjs/common';
import { TalentService } from './talent.service';
import { CreateTalentDto } from './dto/create-talent.dto';
import { UpdateTalentDto } from './dto/update-talent.dto';
import { AuthGuard } from '@nestjs/passport';
import FormatValidation from 'src/helper/validation-format';
import { QueryTalentDto } from './dto/query-talent.dto';

@Controller('talent')
@UseGuards(AuthGuard(`jwt`))
export class TalentController {
  constructor(private readonly talentService: TalentService) { }

  @Post()
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  create(@Body() createTalentDto: CreateTalentDto) {
    return this.talentService.create(createTalentDto);
  }

  @Get()
  findAll(@Query() queryData: QueryTalentDto) {
    return this.talentService.findAll(queryData);
  }

  @Get(`top-five`)
  findTopFive() {
    return this.talentService.topFive();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.talentService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateTalentDto: UpdateTalentDto) {
    return this.talentService.update(id, updateTalentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.talentService.remove(id);
  }
}
