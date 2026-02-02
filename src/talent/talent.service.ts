import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateTalentDto } from './dto/create-talent.dto';
import { UpdateTalentDto } from './dto/update-talent.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UuidService } from 'src/uuid/uuid.service';
import { QueryTalentDto } from './dto/query-talent.dto';

@Injectable()
export class TalentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uuid: UuidService
  ) { }
  async create(createTalentDto: CreateTalentDto) {
    try {
      const { deskripsi, id_guru, id_kategori, link } = createTalentDto
      const findGuru = await this.prisma.guru.findFirst({ where: { uuid: id_guru } })
      if (!findGuru) {
        return {
          success: false,
          message: `Guru tidak ditemukan`,
          data: null
        }
      }

      const findKategori = await this.prisma.kategori.findFirst({ where: { uuid: id_kategori } })
      if (!findKategori) {
        return {
          success: false,
          message: `Kategori bakat tidak ditemukan`,
          data: null
        }
      }

      const saveTalent = await this.prisma.talent.create({
        data: { uuid: this.uuid.generateUuid(), deskripsi, id_guru, id_kategori, link }
      })

      return {
        success: true,
        message: `Talenta berhasil dibuat`,
        data: saveTalent
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async findAll(queryData: QueryTalentDto) {
    try {
      const { page, quantity, search, instansi_id, id_guru, verified } = queryData

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let condition: any = {
        id_guru,
        verified,
        OR: [
          { deskripsi: { contains: search ?? "" } },
          { kategori: { nama: { contains: search ?? "" } } },
          { guru: { nama: { contains: search ?? "" } } }
        ]
      }

      if (instansi_id) condition = {
        ...condition,
        guru: { instansi_id },
      }

      const allTalent = await this.prisma.talent.findMany({
        include: { guru: { include: { instansi: true } }, kategori: true },
        where: condition
      })

      const start = ((page ?? 1) - 1) * (quantity ?? allTalent.length);
      const end = start + (quantity ?? allTalent.length);
      let findTalent = allTalent.slice(start, end);

      return {
        success: true,
        message: `Data talenta berhasil dimuat`,
        data: findTalent,
        meta: {
          totalData: allTalent.length,
          page, quantity
        }
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async findOne(id: string) {
    try {
      const findTalent = await this.prisma.talent.findFirst({
        where: { uuid: id },
        include: { guru: { include: { instansi: true } }, kategori: true },
      })
      if (!findTalent) {
        return {
          success: false,
          message: `Data talenta tidak ditemukan`,
          data: null
        }
      }
      return {
        success: true,
        message: `Data talenta ditemukan`,
        data: findTalent
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async update(id: string, updateTalentDto: UpdateTalentDto) {
    try {
      const findTalent = await this.prisma.talent.findFirst({
        where: { uuid: id },
      })

      if (!findTalent) {
        return {
          success: false,
          message: `Data talenta tidak ditemukan`,
          data: null
        }
      }

      const { deskripsi, id_guru, id_kategori, link, verified } = updateTalentDto

      const saveTalent = await this.prisma.talent.update({
        where: { uuid: id },
        data: {
          deskripsi: deskripsi ?? findTalent.deskripsi,
          id_guru: id_guru ?? findTalent.id_guru,
          id_kategori: id_kategori ?? findTalent.id_kategori,
          link: link ?? findTalent.link,
          verified: verified ?? findTalent.verified
        }
      })

      return {
        success: true,
        message: `Talenta berhasil diubah`,
        data: saveTalent
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async remove(id: string) {
    try {
      const findTalent = await this.prisma.talent.findFirst({
        where: { uuid: id },
      })

      if (!findTalent) {
        return {
          success: false,
          message: `Data talenta tidak ditemukan`,
          data: null
        }
      }

      const dropTalent = await this.prisma.talent.delete({
        where: { uuid: id }
      })

      return {
        success: true,
        message: `Talenta berhasil dihapus`,
        data: dropTalent
      }

    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async topFive() {
    try {
      const topCategories = await this.prisma.kategori.findMany({
        include: {
          _count: {
            select: { talent: true }
          }
        },
        orderBy: {
          talent: {
            _count: 'desc'
          }
        },
        take: 5
      });

      const kategori = topCategories.map(({ uuid, nama, _count }) => ({
        uuid,
        nama,
        count: _count.talent
      }));

      return {
        success: true,
        message: 'Top 5 kategori berdasarkan jumlah talent',
        data: kategori
      };
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }
}
