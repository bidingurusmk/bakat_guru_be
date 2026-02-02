import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateInstansiDto } from './dto/create-instansi.dto';
import { UpdateInstansiDto } from './dto/update-instansi.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UuidService } from 'src/uuid/uuid.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { QueryInstansiDto } from './dto/query-instansi.dto';

@Injectable()
export class InstansiService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uuid: UuidService,
    private readonly bcrypt: BcryptService
  ) { }

  async create(createInstansiDto: CreateInstansiDto) {
    try {
      const { nama, npsn, alamat, password } = createInstansiDto
      const findExistsUser = await this.prisma.users.findFirst({ where: { username: npsn } })
      if (findExistsUser) {
        return {
          success: false,
          message: `NPSN telah terdaftar`,
          data: null
        }
      }

      const uuid = this.uuid.generateUuid()
      const hashedPassword = await this.bcrypt.hashPassword(password)
      const saveUser = await this.prisma.users.create({
        data: {
          uuid, nama, username: npsn, password: hashedPassword, role: `SEKOLAH`
        }
      })

      const saveInstansi = await this.prisma.instansi.create({
        data: {
          uuid, nama, alamat, user_id: saveUser.uuid
        }
      })

      return {
        success: true,
        message: `Instansi baru berhasil dibuat`,
        data: saveInstansi
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong. ${error}`)
    }
  }

  async findAll(queryData: QueryInstansiDto) {
    try {
      const { page, quantity, search } = queryData

      const allInstansi = await this.prisma.instansi.findMany({
        include: { user: true },
        where: {
          OR: [
            { alamat: { contains: search ?? "" } },
            { nama: { contains: search ?? "" } },
            { user: { username: { contains: search ?? "" } } }
          ]
        }
      })

      const start = ((page ?? 1) - 1) * (quantity ?? allInstansi.length);
      const end = start + (quantity ?? allInstansi.length);
      let findInstansi = allInstansi.slice(start, end);

      return {
        success: true,
        message: `Data instansi berhasil dimuat`,
        data: findInstansi,
        meta: {
          totalData: allInstansi.length,
          page, quantity
        }
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong. ${error}`)
    }
  }

  async findOne(id: string) {
    try {
      const findInstansi = await this.prisma.instansi.findFirst({
        where: { uuid: id },
        include: { user: true }
      })
      if (!findInstansi) {
        return {
          success: false,
          message: `Instansi tidak ditemukan`,
          data: null
        }
      }
      return {
        success: true,
        message: `Instansi telah ditemukan`,
        data: findInstansi
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong. ${error}`)
    }
  }

  async update(id: string, updateInstansiDto: UpdateInstansiDto) {
    try {
      const findInstansi = await this.prisma.instansi.findFirst({ where: { uuid: id }, include: { user: true } })
      if (!findInstansi) {
        return {
          success: false,
          message: `Instansi tidak ditemukan`,
          data: null
        }
      }

      const { password, nama, alamat, npsn } = updateInstansiDto

      const saveUser = await this.prisma.users.update({
        where: { uuid: findInstansi.user.uuid },
        data: {
          nama: nama ?? findInstansi.nama,
          username: npsn ?? findInstansi.user.username,
          password: password ? await this.bcrypt.hashPassword(password) : findInstansi.user.password,
        }
      })

      const saveInstansi = await this.prisma.instansi.update({
        where: { uuid: id },
        data: {
          nama: nama ?? findInstansi.nama,
          alamat: alamat ?? findInstansi.alamat,
        }
      })

      return {
        success: true,
        message: `Instansi berhasil diubah`,
        data: saveInstansi
      }

    } catch (error) {
      return new InternalServerErrorException(`Something were wrong. ${error}`)
    }
  }

  async remove(id: string) {
    try {
      const findInstansi = await this.prisma.instansi.findFirst({ where: { uuid: id }, include: { user: true } })
      if (!findInstansi) {
        return {
          success: false,
          message: `Instansi tidak ditemukan`,
          data: null
        }
      }

      const dropInstansi = await this.prisma.instansi.delete({ where: { uuid: id } })
      const dropUser = await this.prisma.users.delete({ where: { uuid: findInstansi.user_id } })
      return {
        success: true,
        message: `Instansi berhasil dihapus`,
        data: dropInstansi
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong. ${error}`)
    }
  }
}
