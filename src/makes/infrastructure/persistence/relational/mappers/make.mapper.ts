import { Make } from '../../../../domain/make';
import { MakeEntity } from '../entities/make.entity';

export class MakeMapper {
  static toDomain(raw: MakeEntity): Make {
    const domainEntity = new Make();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    domainEntity.isPopular = raw.isPopular;
    return domainEntity;
  }

  static toPersistence(domainEntity: Make): MakeEntity {
    const persistenceEntity = new MakeEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    persistenceEntity.isPopular = domainEntity.isPopular;
    return persistenceEntity;
  }
}
