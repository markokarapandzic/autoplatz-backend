import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Model } from '../../models/domain/model';
import { FuelType } from '../../fuel-types/domain/fuel-type';

export class EngineType {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => Model })
  model: Model;

  @ApiProperty({ type: () => FuelType })
  fuelType: FuelType;

  @ApiProperty({ example: '1.9 TDI' })
  name: string;

  @ApiPropertyOptional({ example: 1896 })
  engineCc: number | null;

  @ApiProperty({ example: 105 })
  horsePower: number;
}
