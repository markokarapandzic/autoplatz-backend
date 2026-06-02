import { Favourite } from '../../../../domain/favourite';
import { FavouriteEntity } from '../entities/favourite.entity';
import { CarPostMapper } from '../../../../../car-posts/infrastructure/persistence/relational/mappers/car-post.mapper';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';
import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';

export class FavouriteMapper {
  static toDomain(raw: FavouriteEntity): Favourite {
    const domainEntity = new Favourite();
    domainEntity.id = raw.id;
    domainEntity.carPost = CarPostMapper.toDomain(raw.carPost);
    domainEntity.createdAt = raw.createdAt;
    return domainEntity;
  }

  static toPersistence(domainEntity: Favourite): FavouriteEntity {
    const user = new UserEntity();
    user.id = Number(domainEntity.carPost.user?.id ?? 0);

    const carPost = new CarPostEntity();
    carPost.id = domainEntity.carPost.id;

    const persistenceEntity = new FavouriteEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.user = user;
    persistenceEntity.carPost = carPost;
    persistenceEntity.createdAt = domainEntity.createdAt;
    return persistenceEntity;
  }
}
