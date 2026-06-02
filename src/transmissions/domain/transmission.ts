import { ApiProperty } from '@nestjs/swagger';

export class Transmission {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'Manual' })
  name: string;
}
