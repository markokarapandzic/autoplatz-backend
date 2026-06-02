import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { FuelType } from '../../domain/fuel-type';

export abstract class FuelTypeRepository {
  abstract create(
    data: Omit<FuelType, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<FuelType>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<FuelType[]>;

  abstract findById(id: FuelType['id']): Promise<NullableType<FuelType>>;

  abstract findByIds(ids: FuelType['id'][]): Promise<FuelType[]>;

  abstract update(
    id: FuelType['id'],
    payload: DeepPartial<FuelType>,
  ): Promise<FuelType | null>;

  abstract remove(id: FuelType['id']): Promise<void>;
}
