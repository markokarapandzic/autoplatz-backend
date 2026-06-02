import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class TransmissionDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
