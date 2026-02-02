import { Type } from "class-transformer"
import { IsEnum, IsNumber, IsOptional, IsString, Min } from "class-validator"
import { TALENT_STATUS } from "./update-talent.dto"

export class QueryTalentDto {
    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    @Min(1)
    page?: number

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    @Min(1)
    quantity?: number

    @IsOptional()
    @IsString()
    search?: string

    @IsOptional()
    @IsString()
    instansi_id?: string

    @IsOptional()
    @IsString()
    id_guru?: string

    @IsOptional()
    @IsEnum(TALENT_STATUS)
    verified?: TALENT_STATUS
}
