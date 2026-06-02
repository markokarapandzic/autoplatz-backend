import { Drivetrain } from '../../../../domain/drivetrain';
import { DrivetrainEntity } from '../entities/drivetrain.entity';

export class DrivetrainMapper {
  static toDomain(raw: DrivetrainEntity): Drivetrain {
    const domainEntity = new Drivetrain();
    domainEntity.id = raw.id;
    domainEntity.name = raw.name;
    return domainEntity;
  }

  static toPersistence(domainEntity: Drivetrain): DrivetrainEntity {
    const persistenceEntity = new DrivetrainEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.name = domainEntity.name;
    return persistenceEntity;
  }
}
