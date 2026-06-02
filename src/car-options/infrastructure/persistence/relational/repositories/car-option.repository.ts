import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CarOptionEntity } from '../entities/car-option.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { CarOption } from '../../../../domain/car-option';
import { CarOptionRepository } from '../../car-option.repository';
import { CarOptionMapper } from '../mappers/car-option.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class CarOptionRelationalRepository implements CarOptionRepository {
  constructor(
    @InjectRepository(CarOptionEntity)
    private readonly carOptionRepository: Repository<CarOptionEntity>,
  ) {}

  async create(data: CarOption): Promise<CarOption> {
    const persistenceModel = CarOptionMapper.toPersistence(data);
    const newEntity = await this.carOptionRepository.save(
      this.carOptionRepository.create(persistenceModel),
    );
    return CarOptionMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarOption[]> {
    const entities = await this.carOptionRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => CarOptionMapper.toDomain(entity));
  }

  async findById(id: CarOption['id']): Promise<NullableType<CarOption>> {
    const entity = await this.carOptionRepository.findOne({
      where: { id },
    });

    return entity ? CarOptionMapper.toDomain(entity) : null;
  }

  async findByIds(ids: CarOption['id'][]): Promise<CarOption[]> {
    const entities = await this.carOptionRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => CarOptionMapper.toDomain(entity));
  }

  async update(
    id: CarOption['id'],
    payload: Partial<CarOption>,
  ): Promise<CarOption> {
    const entity = await this.carOptionRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.carOptionRepository.save(
      this.carOptionRepository.create(
        CarOptionMapper.toPersistence({
          ...CarOptionMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return CarOptionMapper.toDomain(updatedEntity);
  }

  async remove(id: CarOption['id']): Promise<void> {
    await this.carOptionRepository.delete(id);
  }
}
