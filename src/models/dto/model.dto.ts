import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ModelDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
