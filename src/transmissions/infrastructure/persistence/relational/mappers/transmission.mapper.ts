import { Transmission } from '../../../../domain/transmission';
import { TransmissionEntity } from '../entities/transmission.entity';

export class TransmissionMapper {
  static toDomain(raw: TransmissionEntity): Transmission {
    const domainEntity = new Transmission();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    return domainEntity;
  }

  static toPersistence(domainEntity: Transmission): TransmissionEntity {
    const persistenceEntity = new TransmissionEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    return persistenceEntity;
  }
}
