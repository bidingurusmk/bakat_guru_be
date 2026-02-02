import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateGuruDto } from './dto/create-guru.dto';
import { UpdateGuruDto } from './dto/update-guru.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UuidService } from 'src/uuid/uuid.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { QueryGuruDto } from './dto/query-guru.dto';

@Injectable()
export class GuruService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uuid: UuidService,
    private readonly bcrypt: BcryptService
  ) { }
  async create(createGuruDto: CreateGuruDto) {
    try {
      const { alamat, email, password, instansi_id, nama, social_media, telepon, tgl_lahir } = createGuruDto
      const findExistsUser = await this.prisma.users.findFirst({ where: { username: email } })
      if (findExistsUser) {
        return {
          success: false,
          message: `Email telah terdaftar`,
          data: null
        }
      }

      const findInstansi = await this.prisma.instansi.findFirst({ where: { uuid: instansi_id } })
      if (!findInstansi) {
        return {
          success: false,
          message: `Instansi tidak terdaftar`,
          data: null
        }
      }

      const uuid = this.uuid.generateUuid()
      const hashedPassword = await this.bcrypt.hashPassword(password)
      const saveUser = await this.prisma.users.create({
        data: {
          uuid, nama, username: email, password: hashedPassword, role: `GURU`
        }
      })

      const saveGuru = await this.prisma.guru.create({
        data: {
          uuid, nama, alamat, social_media, telepon, tgl_lahir, user_id: saveUser.uuid, instansi_id
        }
      })

      return {
        success: true,
        message: `Guru berhasil ditambahkan`,
        data: saveGuru
      }
    } catch (error) {
      return new InternalServerErrorException(`Soemthing were wrong, ${error}`)
    }
  }

  async findAll(queryData: QueryGuruDto) {
    try {
      const { page, quantity, search, instansi_id } = queryData

      const allGuru = await this.prisma.guru.findMany({
        include: { user: true, instansi: true },
        where: {
          instansi_id,
          OR: [
            { alamat: { contains: search ?? "" } },
            { nama: { contains: search ?? "" } },
            { telepon: { contains: search ?? "" } },
            { social_media: { contains: search ?? "" } },
            { instansi: { nama: { contains: search ?? "" } } },
            { user: { username: { contains: search ?? "" } } }
          ]
        }
      })

      const start = ((page ?? 1) - 1) * (quantity ?? allGuru.length);
      const end = start + (quantity ?? allGuru.length);
      let findGuru = allGuru.slice(start, end);

      return {
        success: true,
        message: `Data guru berhasil dimuat`,
        data: findGuru,
        meta: {
          totalData: allGuru.length,
          page, quantity
        }
      }
    } catch (error) {
      return new InternalServerErrorException(`Soemthing were wrong, ${error}`)
    }
  }

  async findOne(id: string) {
    try {
      const findGuru = await this.prisma.guru.findFirst({ where: { uuid: id }, include: { instansi: true, user: true } })
      if (!findGuru) {
        return {
          success: false,
          message: `Data guru tidak terdaftar`,
          data: null
        }
      }
      return {
        success: true,
        message: `Data guru ditemukan`,
        data: findGuru
      }
    } catch (error) {
      return new InternalServerErrorException(`Soemthing were wrong, ${error}`)
    }
  }

  async update(id: string, updateGuruDto: UpdateGuruDto) {
    try {
      const findGuru = await this.prisma.guru.findFirst({ where: { uuid: id }, include: { instansi: true, user: true } })
      if (!findGuru) {
        return {
          success: false,
          message: `Data guru tidak terdaftar`,
          data: null
        }
      }

      const { alamat, email, password, nama, social_media, telepon, tgl_lahir } = updateGuruDto
      const saveUser = await this.prisma.users.update({
        where: { uuid: findGuru.user.uuid },
        data: {
          nama: nama ?? findGuru.nama,
          username: email ?? findGuru.user.username,
          password: password ? await this.bcrypt.hashPassword(password) : findGuru.user.password,
        }
      })

      const saveGuru = await this.prisma.guru.update({
        where: { uuid: id },
        data: {
          nama: nama ?? findGuru.nama,
          alamat: alamat ?? findGuru.alamat,
          social_media: social_media ?? findGuru.social_media,
          telepon: telepon ?? findGuru.telepon,
          tgl_lahir: tgl_lahir ?? findGuru.tgl_lahir,
        }
      })

      return {
        success: true,
        message: `Data guru berhasil diubah`,
        data: saveGuru
      }
    } catch (error) {
      return new InternalServerErrorException(`Soemthing were wrong, ${error}`)
    }
  }

  async remove(id: string) {
    try {
      const findGuru = await this.prisma.guru.findFirst({ where: { uuid: id }, include: { instansi: true, user: true } })
      if (!findGuru) {
        return {
          success: false,
          message: `Guru tidak terdaftar`,
          data: null
        }
      }

      const dropGuru = await this.prisma.guru.delete({ where: { uuid: id } })
      const dropUser = await this.prisma.users.delete({ where: { uuid: findGuru.user_id } })
      return {
        success: true,
        message: `Guru berhasil dihapus`,
        data: dropGuru
      }

    } catch (error) {
      return new InternalServerErrorException(`Soemthing were wrong, ${error}`)
    }
  }
}
