import { IsEnum, IsOptional, IsString } from "class-validator"
export enum TALENT_STATUS {
    VERIFIED = "VERIFIED",
    PENDING = "PENDING",
    DECLINE = "DECLINE",
}
export class UpdateTalentDto {
    @IsOptional()
    @IsString()
    id_guru?: string

    @IsOptional()
    @IsString()
    id_kategori?: string

    @IsOptional()
    @IsString()
    link?: string

    @IsOptional()
    @IsString()
    deskripsi?: string

    @IsOptional()
    @IsEnum(TALENT_STATUS)
    verified?: TALENT_STATUS
}
