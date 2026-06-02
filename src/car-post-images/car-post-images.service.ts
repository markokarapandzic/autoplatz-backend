import { Injectable } from '@nestjs/common';
import { CreateCarPostImageDto } from './dto/create-car-post-image.dto';
import { UpdateCarPostImageDto } from './dto/update-car-post-image.dto';
import { CarPostImageRepository } from './infrastructure/persistence/car-post-image.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { CarPostImage } from './domain/car-post-image';

@Injectable()
export class CarPostImagesService {
  constructor(
    private readonly carPostImageRepository: CarPostImageRepository,
  ) {}

  create(dto: CreateCarPostImageDto): Promise<CarPostImage> {
    return this.carPostImageRepository.create({
      carPostId: dto.carPostId,
      fileId: dto.fileId,
      isPrimary: dto.isPrimary ?? false,
      sortOrder: dto.sortOrder ?? 0,
    });
  }

  findAllWithPagination({
    paginationOptions,
    carPostId,
  }: {
    paginationOptions: IPaginationOptions;
    carPostId?: number;
  }) {
    return this.carPostImageRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      carPostId,
    });
  }

  findById(id: CarPostImage['id']) {
    return this.carPostImageRepository.findById(id);
  }

  findByIds(ids: CarPostImage['id'][]) {
    return this.carPostImageRepository.findByIds(ids);
  }

  update(id: CarPostImage['id'], dto: UpdateCarPostImageDto) {
    return this.carPostImageRepository.update(id, {
      isPrimary: dto.isPrimary,
      sortOrder: dto.sortOrder,
    });
  }

  remove(id: CarPostImage['id']): Promise<void> {
    return this.carPostImageRepository.remove(id);
  }
}
