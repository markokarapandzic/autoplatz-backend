import { ApiProperty } from '@nestjs/swagger';

export class CarPostPrice {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 12500 })
  price: number;

  @ApiProperty()
  changedAt: Date;
}
