import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { EmissionClassEntity } from '../entities/emission-class.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { EmissionClass } from '../../../../domain/emission-class';
import { EmissionClassRepository } from '../../emission-class.repository';
import { EmissionClassMapper } from '../mappers/emission-class.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class EmissionClassRelationalRepository implements EmissionClassRepository {
  constructor(
    @InjectRepository(EmissionClassEntity)
    private readonly emissionClassRepository: Repository<EmissionClassEntity>,
  ) {}

  async create(data: EmissionClass): Promise<EmissionClass> {
    const persistenceModel = EmissionClassMapper.toPersistence(data);
    const newEntity = await this.emissionClassRepository.save(
      this.emissionClassRepository.create(persistenceModel),
    );
    return EmissionClassMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<EmissionClass[]> {
    const entities = await this.emissionClassRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => EmissionClassMapper.toDomain(entity));
  }

  async findById(
    id: EmissionClass['id'],
  ): Promise<NullableType<EmissionClass>> {
    const entity = await this.emissionClassRepository.findOne({
      where: { id },
    });

    return entity ? EmissionClassMapper.toDomain(entity) : null;
  }

  async findByIds(ids: EmissionClass['id'][]): Promise<EmissionClass[]> {
    const entities = await this.emissionClassRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => EmissionClassMapper.toDomain(entity));
  }

  async update(
    id: EmissionClass['id'],
    payload: Partial<EmissionClass>,
  ): Promise<EmissionClass> {
    const entity = await this.emissionClassRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.emissionClassRepository.save(
      this.emissionClassRepository.create(
        EmissionClassMapper.toPersistence({
          ...EmissionClassMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return EmissionClassMapper.toDomain(updatedEntity);
  }

  async remove(id: EmissionClass['id']): Promise<void> {
    await this.emissionClassRepository.delete(id);
  }
}
