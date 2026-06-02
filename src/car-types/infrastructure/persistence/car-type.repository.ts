import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { CarType } from '../../domain/car-type';

export abstract class CarTypeRepository {
  abstract create(
    data: Omit<CarType, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<CarType>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarType[]>;

  abstract findById(id: CarType['id']): Promise<NullableType<CarType>>;

  abstract findByIds(ids: CarType['id'][]): Promise<CarType[]>;

  abstract update(
    id: CarType['id'],
    payload: DeepPartial<CarType>,
  ): Promise<CarType | null>;

  abstract remove(id: CarType['id']): Promise<void>;
}
