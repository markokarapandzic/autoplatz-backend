import { ApiProperty } from '@nestjs/swagger';
import { CarOption } from '../../car-options/domain/car-option';

export class CarOptionValue {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => CarOption })
  option: CarOption;

  @ApiProperty({ example: 'front_rear' })
  value: string;

  @ApiProperty({ example: 'Front & Rear' })
  displayName: string;
}
