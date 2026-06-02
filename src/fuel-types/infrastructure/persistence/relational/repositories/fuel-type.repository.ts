import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { FuelTypeEntity } from '../entities/fuel-type.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { FuelType } from '../../../../domain/fuel-type';
import { FuelTypeRepository } from '../../fuel-type.repository';
import { FuelTypeMapper } from '../mappers/fuel-type.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class FuelTypeRelationalRepository implements FuelTypeRepository {
  constructor(
    @InjectRepository(FuelTypeEntity)
    private readonly fuelTypeRepository: Repository<FuelTypeEntity>,
  ) {}

  async create(data: FuelType): Promise<FuelType> {
    const persistenceModel = FuelTypeMapper.toPersistence(data);
    const newEntity = await this.fuelTypeRepository.save(
      this.fuelTypeRepository.create(persistenceModel),
    );
    return FuelTypeMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<FuelType[]> {
    const entities = await this.fuelTypeRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => FuelTypeMapper.toDomain(entity));
  }

  async findById(id: FuelType['id']): Promise<NullableType<FuelType>> {
    const entity = await this.fuelTypeRepository.findOne({
      where: { id },
    });

    return entity ? FuelTypeMapper.toDomain(entity) : null;
  }

  async findByIds(ids: FuelType['id'][]): Promise<FuelType[]> {
    const entities = await this.fuelTypeRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => FuelTypeMapper.toDomain(entity));
  }

  async update(
    id: FuelType['id'],
    payload: Partial<FuelType>,
  ): Promise<FuelType> {
    const entity = await this.fuelTypeRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.fuelTypeRepository.save(
      this.fuelTypeRepository.create(
        FuelTypeMapper.toPersistence({
          ...FuelTypeMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return FuelTypeMapper.toDomain(updatedEntity);
  }

  async remove(id: FuelType['id']): Promise<void> {
    await this.fuelTypeRepository.delete(id);
  }
}
