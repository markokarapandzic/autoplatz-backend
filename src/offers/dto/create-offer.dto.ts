import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOfferDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Type(() => Number)
  carPostId: number;

  @ApiProperty({ example: 11500 })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiPropertyOptional({ example: 'I can pick it up this weekend.' })
  @IsString()
  @IsOptional()
  message?: string;
}
