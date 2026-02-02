import { IsNotEmpty, IsString } from "class-validator"

export class CreateTalentDto {
    @IsNotEmpty()
    @IsString()
    id_guru: string

    @IsNotEmpty()
    @IsString()
    id_kategori: string

    @IsNotEmpty()
    @IsString()
    link: string

    @IsNotEmpty()
    @IsString()
    deskripsi: string
}
