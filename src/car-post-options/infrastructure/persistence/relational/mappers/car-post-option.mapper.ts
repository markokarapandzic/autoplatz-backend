import { CarPostOption } from '../../../../domain/car-post-option';
import { CarPostOptionEntity } from '../entities/car-post-option.entity';
import { CarOptionValueMapper } from '../../../../../car-option-values/infrastructure/persistence/relational/mappers/car-option-value.mapper';
import { CarOptionValueEntity } from '../../../../../car-option-values/infrastructure/persistence/relational/entities/car-option-value.entity';

export class CarPostOptionMapper {
  static toDomain(raw: CarPostOptionEntity): CarPostOption {
    const domainEntity = new CarPostOption();
    domainEntity.id = raw.id;
    domainEntity.optionValue = CarOptionValueMapper.toDomain(raw.optionValue);
    return domainEntity;
  }

  static toPersistence(domainEntity: CarPostOption): CarPostOptionEntity {
    const optionValue = new CarOptionValueEntity();
    optionValue.id = domainEntity.optionValue.id;

    const persistenceEntity = new CarPostOptionEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.optionValue = optionValue;
    return persistenceEntity;
  }
}
