import { Offer } from '../../../../domain/offer';
import { OfferEntity } from '../entities/offer.entity';
import { UserMapper } from '../../../../../users/infrastructure/persistence/relational/mappers/user.mapper';
import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';

export class OfferMapper {
  static toDomain(raw: OfferEntity): Offer {
    const domainEntity = new Offer();
    domainEntity.id = raw.id;
    domainEntity.user = UserMapper.toDomain(raw.user);
    domainEntity.amount = Number(raw.amount);
    domainEntity.message = raw.message;
    domainEntity.createdAt = raw.createdAt;
    return domainEntity;
  }

  static toPersistence(domainEntity: Offer): OfferEntity {
    const user = new UserEntity();
    user.id = Number(domainEntity.user.id);

    const carPost = new CarPostEntity();
    carPost.id = (domainEntity as any).carPostId;

    const persistenceEntity = new OfferEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.user = user;
    persistenceEntity.carPost = carPost;
    persistenceEntity.amount = domainEntity.amount;
    persistenceEntity.message = domainEntity.message ?? null;
    persistenceEntity.createdAt = domainEntity.createdAt;
    return persistenceEntity;
  }
}
