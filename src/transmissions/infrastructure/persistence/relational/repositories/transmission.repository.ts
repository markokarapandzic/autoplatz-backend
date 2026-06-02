import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { TransmissionEntity } from '../entities/transmission.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Transmission } from '../../../../domain/transmission';
import { TransmissionRepository } from '../../transmission.repository';
import { TransmissionMapper } from '../mappers/transmission.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class TransmissionRelationalRepository implements TransmissionRepository {
  constructor(
    @InjectRepository(TransmissionEntity)
    private readonly transmissionRepository: Repository<TransmissionEntity>,
  ) {}

  async create(data: Transmission): Promise<Transmission> {
    const persistenceModel = TransmissionMapper.toPersistence(data);
    const newEntity = await this.transmissionRepository.save(
      this.transmissionRepository.create(persistenceModel),
    );
    return TransmissionMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Transmission[]> {
    const entities = await this.transmissionRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => TransmissionMapper.toDomain(entity));
  }

  async findById(id: Transmission['id']): Promise<NullableType<Transmission>> {
    const entity = await this.transmissionRepository.findOne({
      where: { id },
    });

    return entity ? TransmissionMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Transmission['id'][]): Promise<Transmission[]> {
    const entities = await this.transmissionRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => TransmissionMapper.toDomain(entity));
  }

  async update(
    id: Transmission['id'],
    payload: Partial<Transmission>,
  ): Promise<Transmission> {
    const entity = await this.transmissionRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.transmissionRepository.save(
      this.transmissionRepository.create(
        TransmissionMapper.toPersistence({
          ...TransmissionMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return TransmissionMapper.toDomain(updatedEntity);
  }

  async remove(id: Transmission['id']): Promise<void> {
    await this.transmissionRepository.delete(id);
  }
}
