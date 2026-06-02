import { ApiProperty } from '@nestjs/swagger';

export class Country {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'Serbia' })
  name: string;

  @ApiProperty({ example: 'RS' })
  code: string;
}
