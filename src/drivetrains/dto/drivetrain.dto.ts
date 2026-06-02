import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DrivetrainDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
