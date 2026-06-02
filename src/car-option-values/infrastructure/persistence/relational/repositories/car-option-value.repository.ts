import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CarOptionValueEntity } from '../entities/car-option-value.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { CarOptionValue } from '../../../../domain/car-option-value';
import { CarOptionValueRepository } from '../../car-option-value.repository';
import { CarOptionValueMapper } from '../mappers/car-option-value.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class CarOptionValueRelationalRepository implements CarOptionValueRepository {
  constructor(
    @InjectRepository(CarOptionValueEntity)
    private readonly carOptionValueRepository: Repository<CarOptionValueEntity>,
  ) {}

  async create(data: CarOptionValue): Promise<CarOptionValue> {
    const persistenceModel = CarOptionValueMapper.toPersistence(data);
    const newEntity = await this.carOptionValueRepository.save(
      this.carOptionValueRepository.create(persistenceModel),
    );
    return CarOptionValueMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarOptionValue[]> {
    const entities = await this.carOptionValueRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => CarOptionValueMapper.toDomain(entity));
  }

  async findById(
    id: CarOptionValue['id'],
  ): Promise<NullableType<CarOptionValue>> {
    const entity = await this.carOptionValueRepository.findOne({
      where: { id },
    });

    return entity ? CarOptionValueMapper.toDomain(entity) : null;
  }

  async findByIds(ids: CarOptionValue['id'][]): Promise<CarOptionValue[]> {
    const entities = await this.carOptionValueRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => CarOptionValueMapper.toDomain(entity));
  }

  async update(
    id: CarOptionValue['id'],
    payload: Partial<CarOptionValue>,
  ): Promise<CarOptionValue> {
    const entity = await this.carOptionValueRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.carOptionValueRepository.save(
      this.carOptionValueRepository.create(
        CarOptionValueMapper.toPersistence({
          ...CarOptionValueMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return CarOptionValueMapper.toDomain(updatedEntity);
  }

  async remove(id: CarOptionValue['id']): Promise<void> {
    await this.carOptionValueRepository.delete(id);
  }
}
