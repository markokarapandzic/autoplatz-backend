import { ApiProperty } from '@nestjs/swagger';
import { CarOptionValue } from '../../car-option-values/domain/car-option-value';

export class CarPostOption {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => CarOptionValue })
  optionValue: CarOptionValue;
}
