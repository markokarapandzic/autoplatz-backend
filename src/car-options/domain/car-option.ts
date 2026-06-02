import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CarOption {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'parking_sensors' })
  name: string;

  @ApiProperty({ example: 'Parking Sensors' })
  displayName: string;

  @ApiPropertyOptional({ example: 'Safety' })
  category: string | null;

  @ApiPropertyOptional({ example: 'Front and rear parking sensors.' })
  description: string | null;
}
