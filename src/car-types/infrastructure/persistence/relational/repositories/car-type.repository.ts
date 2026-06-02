import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CarTypeEntity } from '../entities/car-type.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { CarType } from '../../../../domain/car-type';
import { CarTypeRepository } from '../../car-type.repository';
import { CarTypeMapper } from '../mappers/car-type.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class CarTypeRelationalRepository implements CarTypeRepository {
  constructor(
    @InjectRepository(CarTypeEntity)
    private readonly carTypeRepository: Repository<CarTypeEntity>,
  ) {}

  async create(data: CarType): Promise<CarType> {
    const persistenceModel = CarTypeMapper.toPersistence(data);
    const newEntity = await this.carTypeRepository.save(
      this.carTypeRepository.create(persistenceModel),
    );
    return CarTypeMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarType[]> {
    const entities = await this.carTypeRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => CarTypeMapper.toDomain(entity));
  }

  async findById(id: CarType['id']): Promise<NullableType<CarType>> {
    const entity = await this.carTypeRepository.findOne({
      where: { id },
    });

    return entity ? CarTypeMapper.toDomain(entity) : null;
  }

  async findByIds(ids: CarType['id'][]): Promise<CarType[]> {
    const entities = await this.carTypeRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => CarTypeMapper.toDomain(entity));
  }

  async update(id: CarType['id'], payload: Partial<CarType>): Promise<CarType> {
    const entity = await this.carTypeRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.carTypeRepository.save(
      this.carTypeRepository.create(
        CarTypeMapper.toPersistence({
          ...CarTypeMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return CarTypeMapper.toDomain(updatedEntity);
  }

  async remove(id: CarType['id']): Promise<void> {
    await this.carTypeRepository.delete(id);
  }
}
