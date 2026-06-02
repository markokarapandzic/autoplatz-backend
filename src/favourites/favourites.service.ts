import { Injectable } from '@nestjs/common';
import { CreateFavouriteDto } from './dto/create-favourite.dto';
import { FavouriteRepository } from './infrastructure/persistence/favourite.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Favourite } from './domain/favourite';

@Injectable()
export class FavouritesService {
  constructor(private readonly favouriteRepository: FavouriteRepository) {}

  create(dto: CreateFavouriteDto, userId: number): Promise<Favourite> {
    return this.favouriteRepository.create({
      carPostId: dto.carPostId,
      userId,
    });
  }

  findAllWithPagination({
    paginationOptions,
    userId,
  }: {
    paginationOptions: IPaginationOptions;
    userId?: number;
  }) {
    return this.favouriteRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      userId,
    });
  }

  findById(id: Favourite['id']) {
    return this.favouriteRepository.findById(id);
  }

  remove(id: Favourite['id']): Promise<void> {
    return this.favouriteRepository.remove(id);
  }
}
