import { ApiProperty } from '@nestjs/swagger';

export class Drivetrain {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ example: 'AWD' })
  name: string;
}
