import { Type } from "class-transformer"
import { IsNumber, IsOptional, IsString, Min } from "class-validator"

export class QueryInstansiDto {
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
}
