import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { DrivetrainEntity } from '../entities/drivetrain.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Drivetrain } from '../../../../domain/drivetrain';
import { DrivetrainRepository } from '../../drivetrain.repository';
import { DrivetrainMapper } from '../mappers/drivetrain.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class DrivetrainRelationalRepository implements DrivetrainRepository {
  constructor(
    @InjectRepository(DrivetrainEntity)
    private readonly drivetrainRepository: Repository<DrivetrainEntity>,
  ) {}

  async create(data: Drivetrain): Promise<Drivetrain> {
    const persistenceModel = DrivetrainMapper.toPersistence(data);
    const newEntity = await this.drivetrainRepository.save(
      this.drivetrainRepository.create(persistenceModel),
    );
    return DrivetrainMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Drivetrain[]> {
    const entities = await this.drivetrainRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => DrivetrainMapper.toDomain(entity));
  }

  async findById(id: Drivetrain['id']): Promise<NullableType<Drivetrain>> {
    const entity = await this.drivetrainRepository.findOne({
      where: { id },
    });

    return entity ? DrivetrainMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Drivetrain['id'][]): Promise<Drivetrain[]> {
    const entities = await this.drivetrainRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => DrivetrainMapper.toDomain(entity));
  }

  async update(
    id: Drivetrain['id'],
    payload: Partial<Drivetrain>,
  ): Promise<Drivetrain> {
    const entity = await this.drivetrainRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.drivetrainRepository.save(
      this.drivetrainRepository.create(
        DrivetrainMapper.toPersistence({
          ...DrivetrainMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return DrivetrainMapper.toDomain(updatedEntity);
  }

  async remove(id: Drivetrain['id']): Promise<void> {
    await this.drivetrainRepository.delete(id);
  }
}
