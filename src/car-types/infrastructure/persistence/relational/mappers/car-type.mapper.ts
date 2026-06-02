import { CarType } from '../../../../domain/car-type';
import { CarTypeEntity } from '../entities/car-type.entity';

export class CarTypeMapper {
  static toDomain(raw: CarTypeEntity): CarType {
    const domainEntity = new CarType();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    return domainEntity;
  }

  static toPersistence(domainEntity: CarType): CarTypeEntity {
    const persistenceEntity = new CarTypeEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    return persistenceEntity;
  }
}
