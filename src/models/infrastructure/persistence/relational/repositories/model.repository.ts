import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { ModelEntity } from '../entities/model.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Model } from '../../../../domain/model';
import { ModelRepository } from '../../model.repository';
import { ModelMapper } from '../mappers/model.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class ModelRelationalRepository implements ModelRepository {
  constructor(
    @InjectRepository(ModelEntity)
    private readonly modelRepository: Repository<ModelEntity>,
  ) {}

  async create(data: Model): Promise<Model> {
    const persistenceModel = ModelMapper.toPersistence(data);
    const newEntity = await this.modelRepository.save(
      this.modelRepository.create(persistenceModel),
    );
    return ModelMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
    makeId,
  }: {
    paginationOptions: IPaginationOptions;
    makeId?: number;
  }): Promise<Model[]> {
    const entities = await this.modelRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      where: makeId ? { make: { id: makeId } } : {},
    });

    return entities.map((entity) => ModelMapper.toDomain(entity));
  }

  async findById(id: Model['id']): Promise<NullableType<Model>> {
    const entity = await this.modelRepository.findOne({
      where: { id },
    });

    return entity ? ModelMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Model['id'][]): Promise<Model[]> {
    const entities = await this.modelRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => ModelMapper.toDomain(entity));
  }

  async update(id: Model['id'], payload: Partial<Model>): Promise<Model> {
    const entity = await this.modelRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.modelRepository.save(
      this.modelRepository.create(
        ModelMapper.toPersistence({
          ...ModelMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return ModelMapper.toDomain(updatedEntity);
  }

  async remove(id: Model['id']): Promise<void> {
    await this.modelRepository.delete(id);
  }
}
