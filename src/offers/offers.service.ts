import { Injectable } from '@nestjs/common';
import { CreateOfferDto } from './dto/create-offer.dto';
import { OfferRepository } from './infrastructure/persistence/offer.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Offer } from './domain/offer';

@Injectable()
export class OffersService {
  constructor(private readonly offerRepository: OfferRepository) {}

  create(dto: CreateOfferDto, userId: number): Promise<Offer> {
    return this.offerRepository.create({
      carPostId: dto.carPostId,
      userId,
      amount: dto.amount,
      message: dto.message,
    });
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.offerRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Offer['id']) {
    return this.offerRepository.findById(id);
  }
}
