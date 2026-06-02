import { Model } from '../../../../domain/model';
import { ModelEntity } from '../entities/model.entity';
import { MakeMapper } from '../../../../../makes/infrastructure/persistence/relational/mappers/make.mapper';
import { MakeEntity } from '../../../../../makes/infrastructure/persistence/relational/entities/make.entity';

export class ModelMapper {
  static toDomain(raw: ModelEntity): Model {
    const domainEntity = new Model();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    domainEntity.isPopular = raw.isPopular;
    domainEntity.make = MakeMapper.toDomain(raw.make);
    return domainEntity;
  }

  static toPersistence(domainEntity: Model): ModelEntity {
    const persistenceEntity = new ModelEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    persistenceEntity.isPopular = domainEntity.isPopular;
    const make = new MakeEntity();
    make.id = domainEntity.make.id;
    persistenceEntity.make = make;
    return persistenceEntity;
  }
}
