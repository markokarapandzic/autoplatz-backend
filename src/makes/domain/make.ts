import { ApiProperty } from '@nestjs/swagger';

export class Make {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'Volkswagen' })
  name: string;

  @ApiProperty({ example: false })
  isPopular: boolean;
}
