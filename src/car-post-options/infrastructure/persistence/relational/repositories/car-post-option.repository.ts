import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CarPostOptionEntity } from '../entities/car-post-option.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { CarPostOption } from '../../../../domain/car-post-option';
import { CarPostOptionRepository } from '../../car-post-option.repository';
import { CarPostOptionMapper } from '../mappers/car-post-option.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class CarPostOptionRelationalRepository implements CarPostOptionRepository {
  constructor(
    @InjectRepository(CarPostOptionEntity)
    private readonly carPostOptionRepository: Repository<CarPostOptionEntity>,
  ) {}

  async create(data: CarPostOption): Promise<CarPostOption> {
    const persistenceModel = CarPostOptionMapper.toPersistence(data);
    const newEntity = await this.carPostOptionRepository.save(
      this.carPostOptionRepository.create(persistenceModel),
    );
    return CarPostOptionMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<CarPostOption[]> {
    const entities = await this.carPostOptionRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => CarPostOptionMapper.toDomain(entity));
  }

  async findById(
    id: CarPostOption['id'],
  ): Promise<NullableType<CarPostOption>> {
    const entity = await this.carPostOptionRepository.findOne({
      where: { id },
    });

    return entity ? CarPostOptionMapper.toDomain(entity) : null;
  }

  async findByIds(ids: CarPostOption['id'][]): Promise<CarPostOption[]> {
    const entities = await this.carPostOptionRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => CarPostOptionMapper.toDomain(entity));
  }

  async update(
    id: CarPostOption['id'],
    payload: Partial<CarPostOption>,
  ): Promise<CarPostOption> {
    const entity = await this.carPostOptionRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.carPostOptionRepository.save(
      this.carPostOptionRepository.create(
        CarPostOptionMapper.toPersistence({
          ...CarPostOptionMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return CarPostOptionMapper.toDomain(updatedEntity);
  }

  async remove(id: CarPostOption['id']): Promise<void> {
    await this.carPostOptionRepository.delete(id);
  }
}
