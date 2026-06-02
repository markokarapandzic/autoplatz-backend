import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Transmission } from '../../domain/transmission';

export abstract class TransmissionRepository {
  abstract create(
    data: Omit<Transmission, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Transmission>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Transmission[]>;

  abstract findById(
    id: Transmission['id'],
  ): Promise<NullableType<Transmission>>;

  abstract findByIds(ids: Transmission['id'][]): Promise<Transmission[]>;

  abstract update(
    id: Transmission['id'],
    payload: DeepPartial<Transmission>,
  ): Promise<Transmission | null>;

  abstract remove(id: Transmission['id']): Promise<void>;
}
