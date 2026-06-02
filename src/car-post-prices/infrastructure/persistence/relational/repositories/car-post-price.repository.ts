import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { CarPostPriceEntity } from '../entities/car-post-price.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { CarPostPrice } from '../../../../domain/car-post-price';
import { CarPostPriceRepository } from '../../car-post-price.repository';
import { CarPostPriceMapper } from '../mappers/car-post-price.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class CarPostPriceRelationalRepository implements CarPostPriceRepository {
  constructor(
    @InjectRepository(CarPostPriceEntity)
    private readonly carPostPriceRepository: Repository<CarPostPriceEntity>,
  ) {}

  async findAllWithPagination({
    paginationOptions,
    carPostId,
  }: {
    paginationOptions: IPaginationOptions;
    carPostId?: number;
  }): Promise<CarPostPrice[]> {
    const where: FindOptionsWhere<CarPostPriceEntity> = {};
    if (carPostId) where.carPost = { id: carPostId };

    const entities = await this.carPostPriceRepository.find({
      where,
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      order: { changedAt: 'DESC' },
    });

    return entities.map((entity) => CarPostPriceMapper.toDomain(entity));
  }

  async findById(id: CarPostPrice['id']): Promise<NullableType<CarPostPrice>> {
    const entity = await this.carPostPriceRepository.findOne({ where: { id } });
    return entity ? CarPostPriceMapper.toDomain(entity) : null;
  }
}
