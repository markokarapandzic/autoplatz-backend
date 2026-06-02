import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { EmissionClass } from '../../domain/emission-class';

export abstract class EmissionClassRepository {
  abstract create(
    data: Omit<EmissionClass, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<EmissionClass>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<EmissionClass[]>;

  abstract findById(
    id: EmissionClass['id'],
  ): Promise<NullableType<EmissionClass>>;

  abstract findByIds(ids: EmissionClass['id'][]): Promise<EmissionClass[]>;

  abstract update(
    id: EmissionClass['id'],
    payload: DeepPartial<EmissionClass>,
  ): Promise<EmissionClass | null>;

  abstract remove(id: EmissionClass['id']): Promise<void>;
}
