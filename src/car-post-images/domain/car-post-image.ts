import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FileType } from '../../files/domain/file';

export class CarPostImage {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => FileType })
  file: FileType;

  @ApiProperty({ example: false })
  isPrimary: boolean;

  @ApiProperty({ example: 0 })
  sortOrder: number;

  @ApiProperty()
  createdAt: Date;

  @ApiPropertyOptional()
  carPostId?: number;
}
