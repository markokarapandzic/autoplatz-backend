import { Region } from '../../../../domain/region';
import { RegionEntity } from '../entities/region.entity';
import { CountryMapper } from '../../../../../countries/infrastructure/persistence/relational/mappers/country.mapper';
import { CountryEntity } from '../../../../../countries/infrastructure/persistence/relational/entities/country.entity';

export class RegionMapper {
  static toDomain(raw: RegionEntity): Region {
    const domainEntity = new Region();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    domainEntity.country = CountryMapper.toDomain(raw.country);
    return domainEntity;
  }

  static toPersistence(domainEntity: Region): RegionEntity {
    const persistenceEntity = new RegionEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    const country = new CountryEntity();
    country.id = domainEntity.country.id;
    persistenceEntity.country = country;
    return persistenceEntity;
  }
}
