import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { CarOption } from '../../domain/car-option';

export abstract class CarOptionRepository {
  abstract create(
    data: Omit<CarOption, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<CarOption>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarOption[]>;

  abstract findById(id: CarOption['id']): Promise<NullableType<CarOption>>;

  abstract findByIds(ids: CarOption['id'][]): Promise<CarOption[]>;

  abstract update(
    id: CarOption['id'],
    payload: DeepPartial<CarOption>,
  ): Promise<CarOption | null>;

  abstract remove(id: CarOption['id']): Promise<void>;
}
