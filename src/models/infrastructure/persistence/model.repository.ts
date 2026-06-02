import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Model } from '../../domain/model';

export abstract class ModelRepository {
  abstract create(
    data: Omit<Model, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Model>;

  abstract findAllWithPagination({
    paginationOptions,
    makeId,
  }: {
    paginationOptions: IPaginationOptions;
    makeId?: number;
  }): Promise<Model[]>;

  abstract findById(id: Model['id']): Promise<NullableType<Model>>;

  abstract findByIds(ids: Model['id'][]): Promise<Model[]>;

  abstract update(
    id: Model['id'],
    payload: DeepPartial<Model>,
  ): Promise<Model | null>;

  abstract remove(id: Model['id']): Promise<void>;
}
