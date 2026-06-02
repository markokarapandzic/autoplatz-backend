import { ApiProperty } from '@nestjs/swagger';
import { Make } from '../../makes/domain/make';

export class Model {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => Make })
  make: Make;

  @ApiProperty({ example: 'Golf' })
  name: string;

  @ApiProperty({ example: false })
  isPopular: boolean;
}
