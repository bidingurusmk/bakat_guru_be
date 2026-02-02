import { Controller, Get, Post, Body, Param, Delete, UseGuards, UsePipes, ValidationPipe, Put, Query, Request } from '@nestjs/common';
import { InstansiService } from './instansi.service';
import { CreateInstansiDto } from './dto/create-instansi.dto';
import { UpdateInstansiDto } from './dto/update-instansi.dto';
import { AuthGuard } from '@nestjs/passport';
import FormatValidation from 'src/helper/validation-format';
import { RoleGuard, Roles } from 'src/helper/roles-guard';
import { QueryInstansiDto } from './dto/query-instansi.dto';

@Controller('instansi')
@UseGuards(AuthGuard(`jwt`))
export class InstansiController {
  constructor(private readonly instansiService: InstansiService) { }

  @Post()
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  create(@Body() createInstansiDto: CreateInstansiDto) {
    return this.instansiService.create(createInstansiDto);
  }

  @Get()
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  findAll(@Query() query: QueryInstansiDto) {
    return this.instansiService.findAll(query);
  }

  @Get('me')
  findMe(@Request() req) {
    const id = req.user.uuid
    return this.instansiService.findOne(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.instansiService.findOne(id);
  }

  @Put('me')
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  updateMe(@Request() req, @Body() updateInstansiDto: UpdateInstansiDto) {
    const id = req.user.uuid
    return this.instansiService.update(id, updateInstansiDto);
  }

  @Put(':id')
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`)
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  update(@Param('id') id: string, @Body() updateInstansiDto: UpdateInstansiDto) {
    return this.instansiService.update(id, updateInstansiDto);
  }

  @Delete(':id')
  @UseGuards(RoleGuard)
  @Roles(`ADMIN`)
  remove(@Param('id') id: string) {
    return this.instansiService.remove(id);
  }
}
