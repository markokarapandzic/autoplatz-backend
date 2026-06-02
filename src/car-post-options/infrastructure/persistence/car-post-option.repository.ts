import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { CarPostOption } from '../../domain/car-post-option';

export abstract class CarPostOptionRepository {
  abstract create(
    data: Omit<CarPostOption, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<CarPostOption>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarPostOption[]>;

  abstract findById(
    id: CarPostOption['id'],
  ): Promise<NullableType<CarPostOption>>;

  abstract findByIds(ids: CarPostOption['id'][]): Promise<CarPostOption[]>;

  abstract update(
    id: CarPostOption['id'],
    payload: DeepPartial<CarPostOption>,
  ): Promise<CarPostOption | null>;

  abstract remove(id: CarPostOption['id']): Promise<void>;
}
