// src/common/dto/pagination.dto.ts
import { IsOptional, IsPositive, IsInt } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationDto {
  @ApiProperty({
    required: false,
    default: 1,
    description: 'Page number (starting from 1)',
    example: 1,
  })
  @IsOptional()
  @IsPositive()
  @IsInt()
  @Type(() => Number)
  page: number = 1;

  @ApiProperty({
    required: false,
    default: 10,
    description: 'Number of items per page',
    example: 10,
  })
  @IsOptional()
  @IsPositive()
  @IsInt()
  @Type(() => Number)
  limit: number = 10;
}