import { IsOptional, IsString } from "class-validator"

export class UpdateInstansiDto {
    @IsOptional()
    @IsString()
    nama?: string

    @IsOptional()
    @IsString()
    alamat?: string

    @IsOptional()
    @IsString()
    password?: string

    @IsOptional()
    @IsString()
    npsn?: string
}
