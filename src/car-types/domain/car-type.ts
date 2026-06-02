import { ApiProperty } from '@nestjs/swagger';

export class CarType {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'SUV' })
  name: string;
}
