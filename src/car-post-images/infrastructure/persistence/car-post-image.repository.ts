import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { CarPostImage } from '../../domain/car-post-image';

export abstract class CarPostImageRepository {
  abstract create(data: {
    carPostId: number;
    fileId: string;
    isPrimary?: boolean;
    sortOrder?: number;
  }): Promise<CarPostImage>;

  abstract findAllWithPagination({
    paginationOptions,
    carPostId,
  }: {
    paginationOptions: IPaginationOptions;
    carPostId?: number;
  }): Promise<CarPostImage[]>;

  abstract findById(
    id: CarPostImage['id'],
  ): Promise<NullableType<CarPostImage>>;

  abstract findByIds(ids: CarPostImage['id'][]): Promise<CarPostImage[]>;

  abstract update(
    id: CarPostImage['id'],
    payload: DeepPartial<CarPostImage>,
  ): Promise<CarPostImage | null>;

  abstract remove(id: CarPostImage['id']): Promise<void>;
}
