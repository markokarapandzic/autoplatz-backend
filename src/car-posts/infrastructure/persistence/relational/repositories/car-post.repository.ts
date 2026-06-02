import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  FindOptionsWhere,
  In,
  LessThanOrEqual,
  MoreThanOrEqual,
  Repository,
} from 'typeorm';
import { CarPostEntity } from '../entities/car-post.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { CarPost } from '../../../../domain/car-post';
import { CarPostFilters, CarPostRepository } from '../../car-post.repository';
import { CarPostMapper } from '../mappers/car-post.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class CarPostRelationalRepository implements CarPostRepository {
  constructor(
    @InjectRepository(CarPostEntity)
    private readonly carPostRepository: Repository<CarPostEntity>,
  ) {}

  async create(data: CarPost): Promise<CarPost> {
    const persistenceModel = CarPostMapper.toPersistence(data);
    const newEntity = await this.carPostRepository.save(
      this.carPostRepository.create(persistenceModel),
    );
    return CarPostMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
    filters,
  }: {
    paginationOptions: IPaginationOptions;
    filters?: CarPostFilters;
  }): Promise<CarPost[]> {
    const where: FindOptionsWhere<CarPostEntity> = {};

    if (filters?.modelId || filters?.makeId) {
      where.model = {};
      if (filters.modelId)
        (where.model as FindOptionsWhere<any>).id = filters.modelId;
      if (filters.makeId)
        (where.model as FindOptionsWhere<any>).make = { id: filters.makeId };
    }

    if (filters?.fuelTypeId) where.fuelType = { id: filters.fuelTypeId };
    if (filters?.carTypeId) where.carType = { id: filters.carTypeId };
    if (filters?.transmissionId)
      where.transmission = { id: filters.transmissionId };
    if (filters?.status) where.status = filters.status;

    if (filters?.yearFrom !== undefined && filters?.yearTo !== undefined) {
      where.year = Between(filters.yearFrom, filters.yearTo);
    } else if (filters?.yearFrom !== undefined) {
      where.year = MoreThanOrEqual(filters.yearFrom);
    } else if (filters?.yearTo !== undefined) {
      where.year = LessThanOrEqual(filters.yearTo);
    }

    if (filters?.priceFrom !== undefined && filters?.priceTo !== undefined) {
      where.price = Between(filters.priceFrom, filters.priceTo);
    } else if (filters?.priceFrom !== undefined) {
      where.price = MoreThanOrEqual(filters.priceFrom);
    } else if (filters?.priceTo !== undefined) {
      where.price = LessThanOrEqual(filters.priceTo);
    }

    const entities = await this.carPostRepository.find({
      where,
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      order: { publishedAt: 'DESC' },
    });

    return entities.map((entity) => CarPostMapper.toDomain(entity));
  }

  async findById(id: CarPost['id']): Promise<NullableType<CarPost>> {
    const entity = await this.carPostRepository.findOne({ where: { id } });
    return entity ? CarPostMapper.toDomain(entity) : null;
  }

  async findByIds(ids: CarPost['id'][]): Promise<CarPost[]> {
    const entities = await this.carPostRepository.find({
      where: { id: In(ids) },
    });
    return entities.map((entity) => CarPostMapper.toDomain(entity));
  }

  async update(id: CarPost['id'], payload: Partial<CarPost>): Promise<CarPost> {
    const entity = await this.carPostRepository.findOne({ where: { id } });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.carPostRepository.save(
      this.carPostRepository.create(
        CarPostMapper.toPersistence({
          ...CarPostMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return CarPostMapper.toDomain(updatedEntity);
  }

  async remove(id: CarPost['id']): Promise<void> {
    await this.carPostRepository.softDelete(id);
  }
}
