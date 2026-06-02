import { ApiProperty } from '@nestjs/swagger';
import { CarPost } from '../../car-posts/domain/car-post';

export class Favourite {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => CarPost })
  carPost: CarPost;

  @ApiProperty()
  createdAt: Date;
}
