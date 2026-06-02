import { EmissionClass } from '../../../../domain/emission-class';
import { EmissionClassEntity } from '../entities/emission-class.entity';

export class EmissionClassMapper {
  static toDomain(raw: EmissionClassEntity): EmissionClass {
    const domainEntity = new EmissionClass();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    return domainEntity;
  }

  static toPersistence(domainEntity: EmissionClass): EmissionClassEntity {
    const persistenceEntity = new EmissionClassEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    return persistenceEntity;
  }
}
