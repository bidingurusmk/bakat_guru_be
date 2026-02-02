import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateKategoriDto } from './dto/create-kategori.dto';
import { UpdateKategoriDto } from './dto/update-kategori.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UuidService } from 'src/uuid/uuid.service';
import { QueryKategoriDto } from './dto/query-kategori.dto';
import { find } from 'rxjs';

@Injectable()
export class KategoriService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uuid: UuidService
  ) { }

  async create(createKategoriDto: CreateKategoriDto) {
    try {
      const { nama } = createKategoriDto
      const saveKategori = await this.prisma.kategori.create({
        data: { uuid: this.uuid.generateUuid(), nama }
      })
      return {
        success: true,
        message: `Kategori baru berhasil dibuat`,
        data: saveKategori
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async findAll(queryData: QueryKategoriDto) {
    try {
      const { page, quantity, search } = queryData
      const take: number | undefined = quantity ? Number(quantity) : undefined
      const skip: number | undefined = (page && quantity) ? (page - 1) * quantity : undefined

      const counts = await this.prisma.kategori.count({
        where: {
          OR: [
            { nama: { contains: search ?? "" } }
          ]
        }
      })

      const findKategori = await this.prisma.kategori.findMany({
        skip, take,
        where: {
          OR: [
            { nama: { contains: search ?? "" } }
          ]
        }
      })

      return {
        success: true,
        message: `Data kategori bakat berhasil dimuat`,
        data: findKategori,
        meta: {
          totalData: counts,
          page, quantity
        }
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async findOne(id: string) {
    try {
      const findKategori = await this.prisma.kategori.findFirst({ where: { uuid: id } })
      if (!findKategori) {
        return {
          success: false,
          message: `Kategori tidak ditemukan`,
          data: null
        }
      }

      return {
        success: true,
        message: `Kategori  ditemukan`,
        data: findKategori
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async update(id: string, updateKategoriDto: UpdateKategoriDto) {
    try {
      const findKategori = await this.prisma.kategori.findFirst({ where: { uuid: id } })
      if (!findKategori) {
        return {
          success: false,
          message: `Kategori tidak ditemukan`,
          data: null
        }
      }

      const { nama } = updateKategoriDto
      const saveKategori = await this.prisma.kategori.update({
        where: { uuid: id },
        data: { nama: nama ?? findKategori.nama }
      })
      return {
        success: true,
        message: `Kategori baru berhasil diubah`,
        data: saveKategori
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async remove(id: string) {
    try {
      const findKategori = await this.prisma.kategori.findFirst({ where: { uuid: id } })
      if (!findKategori) {
        return {
          success: false,
          message: `Kategori tidak ditemukan`,
          data: null
        }
      }

      const dropKategori = await this.prisma.kategori.delete({
        where: { uuid: id },
      })
      return {
        success: true,
        message: `Kategori baru berhasil dihapus`,
        data: dropKategori
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }
}
