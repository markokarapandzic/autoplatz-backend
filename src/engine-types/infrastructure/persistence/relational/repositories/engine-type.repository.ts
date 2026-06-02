import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { EngineTypeEntity } from '../entities/engine-type.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { EngineType } from '../../../../domain/engine-type';
import { EngineTypeRepository } from '../../engine-type.repository';
import { EngineTypeMapper } from '../mappers/engine-type.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class EngineTypeRelationalRepository implements EngineTypeRepository {
  constructor(
    @InjectRepository(EngineTypeEntity)
    private readonly engineTypeRepository: Repository<EngineTypeEntity>,
  ) {}

  async create(data: EngineType): Promise<EngineType> {
    const persistenceModel = EngineTypeMapper.toPersistence(data);
    const newEntity = await this.engineTypeRepository.save(
      this.engineTypeRepository.create(persistenceModel),
    );
    return EngineTypeMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
    modelId,
  }: {
    paginationOptions: IPaginationOptions;
    modelId?: number;
  }): Promise<EngineType[]> {
    const entities = await this.engineTypeRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      where: modelId ? { model: { id: modelId } } : {},
    });

    return entities.map((entity) => EngineTypeMapper.toDomain(entity));
  }

  async findById(id: EngineType['id']): Promise<NullableType<EngineType>> {
    const entity = await this.engineTypeRepository.findOne({
      where: { id },
    });

    return entity ? EngineTypeMapper.toDomain(entity) : null;
  }

  async findByIds(ids: EngineType['id'][]): Promise<EngineType[]> {
    const entities = await this.engineTypeRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => EngineTypeMapper.toDomain(entity));
  }

  async update(
    id: EngineType['id'],
    payload: Partial<EngineType>,
  ): Promise<EngineType> {
    const entity = await this.engineTypeRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.engineTypeRepository.save(
      this.engineTypeRepository.create(
        EngineTypeMapper.toPersistence({
          ...EngineTypeMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return EngineTypeMapper.toDomain(updatedEntity);
  }

  async remove(id: EngineType['id']): Promise<void> {
    await this.engineTypeRepository.delete(id);
  }
}
