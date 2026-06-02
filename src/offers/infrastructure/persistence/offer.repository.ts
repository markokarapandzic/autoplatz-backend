import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Offer } from '../../domain/offer';

export abstract class OfferRepository {
  abstract create(data: {
    carPostId: number;
    userId: number;
    amount: number;
    message?: string;
  }): Promise<Offer>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Offer[]>;

  abstract findById(id: Offer['id']): Promise<NullableType<Offer>>;
}
