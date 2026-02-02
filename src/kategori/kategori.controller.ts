import { Controller, Get, Post, Body, Param, Delete, UseGuards, UsePipes, ValidationPipe, Query, Put } from '@nestjs/common';
import { KategoriService } from './kategori.service';
import { CreateKategoriDto } from './dto/create-kategori.dto';
import { UpdateKategoriDto } from './dto/update-kategori.dto';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard, Roles } from 'src/helper/roles-guard';
import FormatValidation from 'src/helper/validation-format';
import { QueryKategoriDto } from './dto/query-kategori.dto';

@Controller('kategori')
@UseGuards(AuthGuard(`jwt`))
export class KategoriController {
  constructor(private readonly kategoriService: KategoriService) { }

  @Post()
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  create(@Body() createKategoriDto: CreateKategoriDto) {
    return this.kategoriService.create(createKategoriDto);
  }

  @Get()
  findAll(@Query() queryData: QueryKategoriDto) {
    return this.kategoriService.findAll(queryData);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.kategoriService.findOne(id);
  }

  @Put(':id')
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  update(@Param('id') id: string, @Body() updateKategoriDto: UpdateKategoriDto) {
    return this.kategoriService.update(id, updateKategoriDto);
  }

  @Delete(':id')
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`)
  remove(@Param('id') id: string) {
    return this.kategoriService.remove(id);
  }
}
