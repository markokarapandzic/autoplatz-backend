import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Favourite } from '../../domain/favourite';

export abstract class FavouriteRepository {
  abstract create(data: {
    carPostId: number;
    userId: number;
  }): Promise<Favourite>;

  abstract findAllWithPagination({
    paginationOptions,
    userId,
  }: {
    paginationOptions: IPaginationOptions;
    userId?: number;
  }): Promise<Favourite[]>;

  abstract findById(id: Favourite['id']): Promise<NullableType<Favourite>>;

  abstract remove(id: Favourite['id']): Promise<void>;
}
