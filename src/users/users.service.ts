import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UuidService } from 'src/uuid/uuid.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { QueryUserDto } from './dto/query-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uuid: UuidService,
    private readonly bcrypt: BcryptService
  ) { }
  async create(createUserDto: CreateUserDto) {
    try {
      const { user_name, email, password } = createUserDto
      const findExistsUser = await this.prisma.users.findFirst({ where: { username: email } })
      if (findExistsUser) {
        return {
          success: false,
          message: `Email telah terdaftar`,
          data: null
        }
      }

      const hashedPassword = await this.bcrypt.hashPassword(password)
      const saveUser = await this.prisma.users.create({
        data: {
          uuid: this.uuid.generateUuid(),
          username: email, nama: user_name, password: hashedPassword, role: `ADMIN`
        }
      })

      return {
        success: true,
        message: `User baru berhasil dibuat`,
        data: saveUser
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async findAll(queryData: QueryUserDto) {
    try {
      const { page, quantity, search } = queryData
      const take: number | undefined = quantity ? Number(quantity) : undefined
      const skip: number | undefined = (page && quantity) ? (page - 1) * quantity : undefined

      const counts = await this.prisma.users.count({
        where: {
          role: `ADMIN`,
          OR: [
            { username: { contains: search ?? "" } },
            { nama: { contains: search ?? "" } },
          ]
        }
      })

      const users = await this.prisma.users.findMany({
        skip, take,
        where: {
          role: `ADMIN`,
          OR: [
            { username: { contains: search ?? "" } },
            { nama: { contains: search ?? "" } },
          ]
        }
      })

      return {
        success: true,
        message: `Data user berhasil dimuat`,
        data: users,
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
      const findUser = await this.prisma.users.findFirst({ where: { uuid: id } })
      if (!findUser) {
        return {
          success: false,
          message: `User tidak ditemukan`,
          data: null
        }
      }
      return {
        success: true,
        message: `User telah ditemukan`,
        data: findUser
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    try {
      const findUser = await this.prisma.users.findFirst({ where: { uuid: id } })
      if (!findUser) {
        return {
          success: false,
          message: `User tidak ditemukan`,
          data: null
        }
      }

      const { user_name, email, password } = updateUserDto
      const saveUser = await this.prisma.users.update({
        where: { uuid: id },
        data: {
          nama: user_name ?? findUser.nama,
          username: email ?? findUser.username,
          password: password ? await this.bcrypt.hashPassword(password) : findUser.password
        }
      })

      return {
        success: true,
        message: `Data user berhasil diubah`,
        data: saveUser
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }

  async remove(id: string) {
    try {
      const findUser = await this.prisma.users.findFirst({ where: { uuid: id } })
      if (!findUser) {
        return {
          success: false,
          message: `User tidak ditemukan`,
          data: null
        }
      }

      const dropUser = await this.prisma.users.delete({
        where: { uuid: id }
      })

      return {
        success: true,
        message: `Data user berhasil dihapus`,
        data: dropUser
      }
    } catch (error) {
      return new InternalServerErrorException(`Something were wrong, ${error}`)
    }
  }
}
