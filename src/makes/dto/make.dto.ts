import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class MakeDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
