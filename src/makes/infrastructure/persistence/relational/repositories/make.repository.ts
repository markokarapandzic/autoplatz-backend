import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { MakeEntity } from '../entities/make.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Make } from '../../../../domain/make';
import { MakeRepository } from '../../make.repository';
import { MakeMapper } from '../mappers/make.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class MakeRelationalRepository implements MakeRepository {
  constructor(
    @InjectRepository(MakeEntity)
    private readonly makeRepository: Repository<MakeEntity>,
  ) {}

  async create(data: Make): Promise<Make> {
    const persistenceModel = MakeMapper.toPersistence(data);
    const newEntity = await this.makeRepository.save(
      this.makeRepository.create(persistenceModel),
    );
    return MakeMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Make[]> {
    const entities = await this.makeRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => MakeMapper.toDomain(entity));
  }

  async findById(id: Make['id']): Promise<NullableType<Make>> {
    const entity = await this.makeRepository.findOne({
      where: { id },
    });

    return entity ? MakeMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Make['id'][]): Promise<Make[]> {
    const entities = await this.makeRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => MakeMapper.toDomain(entity));
  }

  async update(id: Make['id'], payload: Partial<Make>): Promise<Make> {
    const entity = await this.makeRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.makeRepository.save(
      this.makeRepository.create(
        MakeMapper.toPersistence({
          ...MakeMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return MakeMapper.toDomain(updatedEntity);
  }

  async remove(id: Make['id']): Promise<void> {
    await this.makeRepository.delete(id);
  }
}
