import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCarPostDto {
  @ApiProperty({ example: 'VW Golf 7 1.6 TDI' })
  @IsString()
  title: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Type(() => Number)
  modelId: number;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  engineTypeId?: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Type(() => Number)
  fuelTypeId: number;

  @ApiProperty({ example: 2019 })
  @IsInt()
  @Min(1900)
  @Type(() => Number)
  year: number;

  @ApiPropertyOptional({ example: 'White' })
  @IsString()
  @IsOptional()
  color?: string;

  @ApiProperty({ example: 120000 })
  @IsInt()
  @Min(0)
  @Type(() => Number)
  mileage: number;

  @ApiProperty({ example: 12500 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  transmissionId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  drivetrainId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  carTypeId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  emissionClassId?: number;

  @ApiPropertyOptional({ example: '2025-12-31' })
  @IsString()
  @IsOptional()
  registrationValidUntil?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  originCountryId?: number;

  @ApiPropertyOptional({ example: 'Great condition, one owner.' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: 'S-Line' })
  @IsString()
  @IsOptional()
  markings?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  locationCountryId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  locationRegionId?: number;

  @ApiPropertyOptional({ example: 'Bulevar Oslobođenja 12' })
  @IsString()
  @IsOptional()
  locationAddress?: string;
}
