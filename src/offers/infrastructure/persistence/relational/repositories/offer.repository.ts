import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OfferEntity } from '../entities/offer.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Offer } from '../../../../domain/offer';
import { OfferRepository } from '../../offer.repository';
import { OfferMapper } from '../mappers/offer.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';
import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';

@Injectable()
export class OfferRelationalRepository implements OfferRepository {
  constructor(
    @InjectRepository(OfferEntity)
    private readonly offerRepository: Repository<OfferEntity>,
  ) {}

  async create(data: {
    carPostId: number;
    userId: number;
    amount: number;
    message?: string;
  }): Promise<Offer> {
    const entity = new OfferEntity();
    entity.user = Object.assign(new UserEntity(), { id: data.userId });
    entity.carPost = Object.assign(new CarPostEntity(), { id: data.carPostId });
    entity.amount = data.amount;
    entity.message = data.message ?? null;

    const saved = await this.offerRepository.save(entity);
    const full = await this.offerRepository.findOneOrFail({
      where: { id: saved.id },
    });
    return OfferMapper.toDomain(full);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Offer[]> {
    const entities = await this.offerRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      order: { createdAt: 'DESC' },
    });

    return entities.map((entity) => OfferMapper.toDomain(entity));
  }

  async findById(id: Offer['id']): Promise<NullableType<Offer>> {
    const entity = await this.offerRepository.findOne({ where: { id } });
    return entity ? OfferMapper.toDomain(entity) : null;
  }
}
