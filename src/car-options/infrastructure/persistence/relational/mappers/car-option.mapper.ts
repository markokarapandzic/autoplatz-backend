import { CarOption } from '../../../../domain/car-option';
import { CarOptionEntity } from '../entities/car-option.entity';

export class CarOptionMapper {
  static toDomain(raw: CarOptionEntity): CarOption {
    const domainEntity = new CarOption();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    domainEntity.displayName = raw.displayName;
    domainEntity.category = raw.category;
    domainEntity.description = raw.description;
    return domainEntity;
  }

  static toPersistence(domainEntity: CarOption): CarOptionEntity {
    const persistenceEntity = new CarOptionEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    persistenceEntity.displayName = domainEntity.displayName;
    persistenceEntity.category = domainEntity.category;
    persistenceEntity.description = domainEntity.description;
    return persistenceEntity;
  }
}
