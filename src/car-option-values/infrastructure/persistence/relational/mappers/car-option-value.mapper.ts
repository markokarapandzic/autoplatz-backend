import { CarOptionValue } from '../../../../domain/car-option-value';
import { CarOptionValueEntity } from '../entities/car-option-value.entity';
import { CarOptionMapper } from '../../../../../car-options/infrastructure/persistence/relational/mappers/car-option.mapper';
import { CarOptionEntity } from '../../../../../car-options/infrastructure/persistence/relational/entities/car-option.entity';

export class CarOptionValueMapper {
  static toDomain(raw: CarOptionValueEntity): CarOptionValue {
    const domainEntity = new CarOptionValue();
    domainEntity.id = raw.id;
    domainEntity.option = CarOptionMapper.toDomain(raw.option);
    domainEntity.value = raw.value;
    domainEntity.displayName = raw.displayName;
    return domainEntity;
  }

  static toPersistence(domainEntity: CarOptionValue): CarOptionValueEntity {
    const option = new CarOptionEntity();
    option.id = domainEntity.option.id;

    const persistenceEntity = new CarOptionValueEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.option = option;
    persistenceEntity.value = domainEntity.value;
    persistenceEntity.displayName = domainEntity.displayName;
    return persistenceEntity;
  }
}
