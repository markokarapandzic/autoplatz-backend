import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { CarPost } from '../../domain/car-post';
import { CarPostStatusEnum } from '../../car-post-status.enum';

export type CarPostFilters = {
  makeId?: number;
  modelId?: number;
  yearFrom?: number;
  yearTo?: number;
  priceFrom?: number;
  priceTo?: number;
  fuelTypeId?: number;
  carTypeId?: number;
  transmissionId?: number;
  status?: CarPostStatusEnum;
};

export abstract class CarPostRepository {
  abstract create(
    data: Omit<CarPost, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<CarPost>;

  abstract findAllWithPagination({
    paginationOptions,
    filters,
  }: {
    paginationOptions: IPaginationOptions;
    filters?: CarPostFilters;
  }): Promise<CarPost[]>;

  abstract findById(id: CarPost['id']): Promise<NullableType<CarPost>>;

  abstract findByIds(ids: CarPost['id'][]): Promise<CarPost[]>;

  abstract update(
    id: CarPost['id'],
    payload: DeepPartial<CarPost>,
  ): Promise<CarPost | null>;

  abstract remove(id: CarPost['id']): Promise<void>;
}
