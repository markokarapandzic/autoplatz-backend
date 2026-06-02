import { Country } from '../../../../domain/country';
import { CountryEntity } from '../entities/country.entity';

export class CountryMapper {
  static toDomain(raw: CountryEntity): Country {
    const domainEntity = new Country();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    domainEntity.code = raw.code;
    return domainEntity;
  }

  static toPersistence(domainEntity: Country): CountryEntity {
    const persistenceEntity = new CountryEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    persistenceEntity.code = domainEntity.code;
    return persistenceEntity;
  }
}
