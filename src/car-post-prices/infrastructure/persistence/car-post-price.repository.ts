import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { CarPostPrice } from '../../domain/car-post-price';

export abstract class CarPostPriceRepository {
  abstract findAllWithPagination({
    paginationOptions,
    carPostId,
  }: {
    paginationOptions: IPaginationOptions;
    carPostId?: number;
  }): Promise<CarPostPrice[]>;

  abstract findById(
    id: CarPostPrice['id'],
  ): Promise<NullableType<CarPostPrice>>;
}
