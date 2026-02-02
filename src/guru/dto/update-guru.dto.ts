import { IsEmail, IsOptional, IsString } from "class-validator"

export class UpdateGuruDto {
    @IsOptional()
    @IsString()
    nama?: string

    @IsOptional()
    @IsString()
    telepon?: string

    @IsOptional()
    @IsString()
    tgl_lahir?: string

    @IsOptional()
    @IsString()
    social_media?: string

    @IsOptional()
    @IsString()
    alamat?: string

    @IsOptional()
    @IsString()
    instansi_id?: string

    @IsOptional()
    @IsEmail()
    email?: string

    @IsOptional()
    @IsString()
    password?: string
}
