import { IsEmail, IsNotEmpty, IsString } from "class-validator"

export class CreateGuruDto {
    @IsNotEmpty()
    @IsString()
    nama: string

    @IsNotEmpty()
    @IsString()
    telepon: string

    @IsNotEmpty()
    @IsString()
    tgl_lahir: string

    @IsNotEmpty()
    @IsString()
    social_media: string

    @IsNotEmpty()
    @IsString()
    alamat: string

    @IsNotEmpty()
    @IsString()
    instansi_id: string

    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    @IsString()
    password: string
}
