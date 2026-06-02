import { ApiProperty } from '@nestjs/swagger';
import { Country } from '../../countries/domain/country';

export class Region {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => Country })
  country: Country;

  @ApiProperty({ example: 'Vojvodina' })
  name: string;
}
