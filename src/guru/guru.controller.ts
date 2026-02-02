import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UsePipes, ValidationPipe, Query, Request, Put } from '@nestjs/common';
import { GuruService } from './guru.service';
import { CreateGuruDto } from './dto/create-guru.dto';
import { UpdateGuruDto } from './dto/update-guru.dto';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard, Roles } from 'src/helper/roles-guard';
import FormatValidation from 'src/helper/validation-format';
import { QueryGuruDto } from './dto/query-guru.dto';

@Controller('guru')
@UseGuards(AuthGuard(`jwt`))
export class GuruController {
  constructor(private readonly guruService: GuruService) { }

  @Post()
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`, `SEKOLAH`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  create(@Body() createGuruDto: CreateGuruDto) {
    return this.guruService.create(createGuruDto);
  }

  @Get()
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`, `SEKOLAH`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  findAll(@Query() queryData: QueryGuruDto) {
    return this.guruService.findAll(queryData);
  }

  @Get('me')
  findMe(@Request() req) {
    const id = req.user.uuid
    return this.guruService.findOne(id);
  }

  @Get(':id')
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`, `SEKOLAH`)
  findOne(@Param('id') id: string) {
    return this.guruService.findOne(id);
  }

  @Put('me')

  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  updateMe(@Body() updateGuruDto: UpdateGuruDto, @Request() req) {
    const id = req.user.uuid
    return this.guruService.update(id, updateGuruDto);
  }

  @Put(':id')
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`, `SEKOLAH`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  update(@Param('id') id: string, @Body() updateGuruDto: UpdateGuruDto) {
    return this.guruService.update(id, updateGuruDto);
  }

  @Delete(':id')
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`, `SEKOLAH`)
  remove(@Param('id') id: string) {
    return this.guruService.remove(id);
  }
}
