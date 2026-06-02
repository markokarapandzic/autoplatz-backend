import { ApiProperty } from '@nestjs/swagger';

export class FuelType {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'Diesel' })
  name: string;
}
