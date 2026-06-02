import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { EngineType } from '../../domain/engine-type';

export abstract class EngineTypeRepository {
  abstract create(
    data: Omit<EngineType, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<EngineType>;

  abstract findAllWithPagination({
    paginationOptions,
    modelId,
  }: {
    paginationOptions: IPaginationOptions;
    modelId?: number;
  }): Promise<EngineType[]>;

  abstract findById(id: EngineType['id']): Promise<NullableType<EngineType>>;

  abstract findByIds(ids: EngineType['id'][]): Promise<EngineType[]>;

  abstract update(
    id: EngineType['id'],
    payload: DeepPartial<EngineType>,
  ): Promise<EngineType | null>;

  abstract remove(id: EngineType['id']): Promise<void>;
}
