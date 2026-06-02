import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { CarOptionValue } from '../../domain/car-option-value';

export abstract class CarOptionValueRepository {
  abstract create(
    data: Omit<CarOptionValue, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<CarOptionValue>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarOptionValue[]>;

  abstract findById(
    id: CarOptionValue['id'],
  ): Promise<NullableType<CarOptionValue>>;

  abstract findByIds(ids: CarOptionValue['id'][]): Promise<CarOptionValue[]>;

  abstract update(
    id: CarOptionValue['id'],
    payload: DeepPartial<CarOptionValue>,
  ): Promise<CarOptionValue | null>;

  abstract remove(id: CarOptionValue['id']): Promise<void>;
}
