import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, In, Repository } from 'typeorm';
import { CarPostImageEntity } from '../entities/car-post-image.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { CarPostImage } from '../../../../domain/car-post-image';
import { CarPostImageRepository } from '../../car-post-image.repository';
import { CarPostImageMapper } from '../mappers/car-post-image.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';
import { FileEntity } from '../../../../../files/infrastructure/persistence/relational/entities/file.entity';

@Injectable()
export class CarPostImageRelationalRepository implements CarPostImageRepository {
  constructor(
    @InjectRepository(CarPostImageEntity)
    private readonly carPostImageRepository: Repository<CarPostImageEntity>,
  ) {}

  async create(data: {
    carPostId: number;
    fileId: string;
    isPrimary?: boolean;
    sortOrder?: number;
  }): Promise<CarPostImage> {
    const entity = new CarPostImageEntity();
    entity.carPost = Object.assign(new CarPostEntity(), { id: data.carPostId });
    entity.file = Object.assign(new FileEntity(), { id: data.fileId });
    entity.isPrimary = data.isPrimary ?? false;
    entity.sortOrder = data.sortOrder ?? 0;

    const saved = await this.carPostImageRepository.save(entity);
    const full = await this.carPostImageRepository.findOneOrFail({
      where: { id: saved.id },
    });
    return CarPostImageMapper.toDomain(full);
  }

  async findAllWithPagination({
    paginationOptions,
    carPostId,
  }: {
    paginationOptions: IPaginationOptions;
    carPostId?: number;
  }): Promise<CarPostImage[]> {
    const where: FindOptionsWhere<CarPostImageEntity> = {};
    if (carPostId) where.carPost = { id: carPostId };

    const entities = await this.carPostImageRepository.find({
      where,
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      order: { sortOrder: 'ASC' },
    });

    return entities.map((entity) => CarPostImageMapper.toDomain(entity));
  }

  async findById(id: CarPostImage['id']): Promise<NullableType<CarPostImage>> {
    const entity = await this.carPostImageRepository.findOne({ where: { id } });
    return entity ? CarPostImageMapper.toDomain(entity) : null;
  }

  async findByIds(ids: CarPostImage['id'][]): Promise<CarPostImage[]> {
    const entities = await this.carPostImageRepository.find({
      where: { id: In(ids) },
    });
    return entities.map((entity) => CarPostImageMapper.toDomain(entity));
  }

  async update(
    id: CarPostImage['id'],
    payload: Partial<CarPostImage>,
  ): Promise<CarPostImage | null> {
    const entity = await this.carPostImageRepository.findOne({ where: { id } });
    if (!entity) return null;

    if (payload.isPrimary !== undefined) entity.isPrimary = payload.isPrimary;
    if (payload.sortOrder !== undefined) entity.sortOrder = payload.sortOrder;

    const updated = await this.carPostImageRepository.save(entity);
    return CarPostImageMapper.toDomain(updated);
  }

  async remove(id: CarPostImage['id']): Promise<void> {
    await this.carPostImageRepository.delete(id);
  }
}
