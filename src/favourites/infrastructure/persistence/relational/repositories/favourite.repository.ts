import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { FavouriteEntity } from '../entities/favourite.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Favourite } from '../../../../domain/favourite';
import { FavouriteRepository } from '../../favourite.repository';
import { FavouriteMapper } from '../mappers/favourite.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';
import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';

@Injectable()
export class FavouriteRelationalRepository implements FavouriteRepository {
  constructor(
    @InjectRepository(FavouriteEntity)
    private readonly favouriteRepository: Repository<FavouriteEntity>,
  ) {}

  async create(data: {
    carPostId: number;
    userId: number;
  }): Promise<Favourite> {
    const entity = new FavouriteEntity();
    entity.user = Object.assign(new UserEntity(), { id: data.userId });
    entity.carPost = Object.assign(new CarPostEntity(), { id: data.carPostId });

    const saved = await this.favouriteRepository.save(entity);
    const full = await this.favouriteRepository.findOneOrFail({
      where: { id: saved.id },
    });
    return FavouriteMapper.toDomain(full);
  }

  async findAllWithPagination({
    paginationOptions,
    userId,
  }: {
    paginationOptions: IPaginationOptions;
    userId?: number;
  }): Promise<Favourite[]> {
    const where: FindOptionsWhere<FavouriteEntity> = {};
    if (userId) where.user = { id: userId };

    const entities = await this.favouriteRepository.find({
      where,
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      order: { createdAt: 'DESC' },
    });

    return entities.map((entity) => FavouriteMapper.toDomain(entity));
  }

  async findById(id: Favourite['id']): Promise<NullableType<Favourite>> {
    const entity = await this.favouriteRepository.findOne({ where: { id } });
    return entity ? FavouriteMapper.toDomain(entity) : null;
  }

  async remove(id: Favourite['id']): Promise<void> {
    await this.favouriteRepository.delete(id);
  }
}
