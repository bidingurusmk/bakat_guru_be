import { IsNotEmpty, IsString } from "class-validator"

export class CreateInstansiDto {
    @IsNotEmpty()
    @IsString()
    nama: string

    @IsNotEmpty()
    @IsString()
    alamat: string

    @IsNotEmpty()
    @IsString()
    password: string

    @IsNotEmpty()
    @IsString()
    npsn: string
}
