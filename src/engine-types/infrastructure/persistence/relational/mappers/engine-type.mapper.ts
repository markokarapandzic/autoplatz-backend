import { EngineType } from '../../../../domain/engine-type';
import { EngineTypeEntity } from '../entities/engine-type.entity';
import { ModelMapper } from '../../../../../models/infrastructure/persistence/relational/mappers/model.mapper';
import { ModelEntity } from '../../../../../models/infrastructure/persistence/relational/entities/model.entity';
import { FuelTypeMapper } from '../../../../../fuel-types/infrastructure/persistence/relational/mappers/fuel-type.mapper';
import { FuelTypeEntity } from '../../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';

export class EngineTypeMapper {
  static toDomain(raw: EngineTypeEntity): EngineType {
    const domainEntity = new EngineType();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    domainEntity.engineCc = raw.engineCc;
    domainEntity.horsePower = raw.horsePower;
    domainEntity.model = ModelMapper.toDomain(raw.model);
    domainEntity.fuelType = FuelTypeMapper.toDomain(raw.fuelType);
    return domainEntity;
  }

  static toPersistence(domainEntity: EngineType): EngineTypeEntity {
    const persistenceEntity = new EngineTypeEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    persistenceEntity.engineCc = domainEntity.engineCc;
    persistenceEntity.horsePower = domainEntity.horsePower;
    const model = new ModelEntity();
    model.id = domainEntity.model.id;
    persistenceEntity.model = model;
    const fuelType = new FuelTypeEntity();
    fuelType.id = domainEntity.fuelType.id;
    persistenceEntity.fuelType = fuelType;
    return persistenceEntity;
  }
}
