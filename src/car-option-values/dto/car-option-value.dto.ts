import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CarOptionValueDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
