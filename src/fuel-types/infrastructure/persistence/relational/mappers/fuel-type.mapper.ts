import { FuelType } from '../../../../domain/fuel-type';
import { FuelTypeEntity } from '../entities/fuel-type.entity';

export class FuelTypeMapper {
  static toDomain(raw: FuelTypeEntity): FuelType {
    const domainEntity = new FuelType();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    return domainEntity;
  }

  static toPersistence(domainEntity: FuelType): FuelTypeEntity {
    const persistenceEntity = new FuelTypeEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    return persistenceEntity;
  }
}
