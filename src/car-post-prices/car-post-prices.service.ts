import { Injectable } from '@nestjs/common';
import { CarPostPriceRepository } from './infrastructure/persistence/car-post-price.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { CarPostPrice } from './domain/car-post-price';

@Injectable()
export class CarPostPricesService {
  constructor(
    private readonly carPostPriceRepository: CarPostPriceRepository,
  ) {}

  findAllWithPagination({
    paginationOptions,
    carPostId,
  }: {
    paginationOptions: IPaginationOptions;
    carPostId?: number;
  }) {
    return this.carPostPriceRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      carPostId,
    });
  }

  findById(id: CarPostPrice['id']) {
    return this.carPostPriceRepository.findById(id);
  }
}
