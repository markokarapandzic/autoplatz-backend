import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { User } from '../../users/domain/user';

export class Offer {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => User })
  user: User;

  @ApiProperty({ example: 11500 })
  amount: number;

  @ApiPropertyOptional({ example: 'I can pick it up this weekend.' })
  message: string | null;

  @ApiProperty()
  createdAt: Date;
}
