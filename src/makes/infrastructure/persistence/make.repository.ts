import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Make } from '../../domain/make';

export abstract class MakeRepository {
  abstract create(
    data: Omit<Make, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Make>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Make[]>;

  abstract findById(id: Make['id']): Promise<NullableType<Make>>;

  abstract findByIds(ids: Make['id'][]): Promise<Make[]>;

  abstract update(
    id: Make['id'],
    payload: DeepPartial<Make>,
  ): Promise<Make | null>;

  abstract remove(id: Make['id']): Promise<void>;
}
