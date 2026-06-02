import { CarPostPrice } from '../../../../domain/car-post-price';
import { CarPostPriceEntity } from '../entities/car-post-price.entity';

export class CarPostPriceMapper {
  static toDomain(raw: CarPostPriceEntity): CarPostPrice {
    const domainEntity = new CarPostPrice();
    domainEntity.id = raw.id;
    domainEntity.price = Number(raw.price);
    domainEntity.changedAt = raw.changedAt;
    return domainEntity;
  }

  static toPersistence(domainEntity: CarPostPrice): CarPostPriceEntity {
    const persistenceEntity = new CarPostPriceEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.price = domainEntity.price;
    persistenceEntity.changedAt = domainEntity.changedAt;
    return persistenceEntity;
  }
}
