import { ApiProperty } from '@nestjs/swagger';

export class EmissionClass {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'EURO 6' })
  name: string;
}
