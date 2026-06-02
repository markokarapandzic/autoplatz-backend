import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CarPostImageDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
