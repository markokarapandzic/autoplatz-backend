import { CarPost } from '../../../../domain/car-post';
import { CarPostEntity } from '../entities/car-post.entity';
import { UserMapper } from '../../../../../users/infrastructure/persistence/relational/mappers/user.mapper';
import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';
import { ModelMapper } from '../../../../../models/infrastructure/persistence/relational/mappers/model.mapper';
import { ModelEntity } from '../../../../../models/infrastructure/persistence/relational/entities/model.entity';
import { EngineTypeMapper } from '../../../../../engine-types/infrastructure/persistence/relational/mappers/engine-type.mapper';
import { EngineTypeEntity } from '../../../../../engine-types/infrastructure/persistence/relational/entities/engine-type.entity';
import { FuelTypeMapper } from '../../../../../fuel-types/infrastructure/persistence/relational/mappers/fuel-type.mapper';
import { FuelTypeEntity } from '../../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';
import { TransmissionMapper } from '../../../../../transmissions/infrastructure/persistence/relational/mappers/transmission.mapper';
import { TransmissionEntity } from '../../../../../transmissions/infrastructure/persistence/relational/entities/transmission.entity';
import { DrivetrainMapper } from '../../../../../drivetrains/infrastructure/persistence/relational/mappers/drivetrain.mapper';
import { DrivetrainEntity } from '../../../../../drivetrains/infrastructure/persistence/relational/entities/drivetrain.entity';
import { CarTypeMapper } from '../../../../../car-types/infrastructure/persistence/relational/mappers/car-type.mapper';
import { CarTypeEntity } from '../../../../../car-types/infrastructure/persistence/relational/entities/car-type.entity';
import { EmissionClassMapper } from '../../../../../emission-classes/infrastructure/persistence/relational/mappers/emission-class.mapper';
import { EmissionClassEntity } from '../../../../../emission-classes/infrastructure/persistence/relational/entities/emission-class.entity';
import { CountryMapper } from '../../../../../countries/infrastructure/persistence/relational/mappers/country.mapper';
import { CountryEntity } from '../../../../../countries/infrastructure/persistence/relational/entities/country.entity';
import { RegionMapper } from '../../../../../regions/infrastructure/persistence/relational/mappers/region.mapper';
import { RegionEntity } from '../../../../../regions/infrastructure/persistence/relational/entities/region.entity';

export class CarPostMapper {
  static toDomain(raw: CarPostEntity): CarPost {
    const domainEntity = new CarPost();
    domainEntity.id = raw.id;
    domainEntity.user = UserMapper.toDomain(raw.user);
    domainEntity.title = raw.title;
    domainEntity.model = ModelMapper.toDomain(raw.model);
    domainEntity.engineType = raw.engineType
      ? EngineTypeMapper.toDomain(raw.engineType)
      : null;
    domainEntity.fuelType = FuelTypeMapper.toDomain(raw.fuelType);
    domainEntity.year = raw.year;
    domainEntity.color = raw.color;
    domainEntity.mileage = raw.mileage;
    domainEntity.price = Number(raw.price);
    domainEntity.transmission = raw.transmission
      ? TransmissionMapper.toDomain(raw.transmission)
      : null;
    domainEntity.drivetrain = raw.drivetrain
      ? DrivetrainMapper.toDomain(raw.drivetrain)
      : null;
    domainEntity.carType = raw.carType
      ? CarTypeMapper.toDomain(raw.carType)
      : null;
    domainEntity.emissionClass = raw.emissionClass
      ? EmissionClassMapper.toDomain(raw.emissionClass)
      : null;
    domainEntity.registrationValidUntil = raw.registrationValidUntil;
    domainEntity.originCountry = raw.originCountry
      ? CountryMapper.toDomain(raw.originCountry)
      : null;
    domainEntity.description = raw.description;
    domainEntity.markings = raw.markings;
    domainEntity.locationCountry = raw.locationCountry
      ? CountryMapper.toDomain(raw.locationCountry)
      : null;
    domainEntity.locationRegion = raw.locationRegion
      ? RegionMapper.toDomain(raw.locationRegion)
      : null;
    domainEntity.locationAddress = raw.locationAddress;
    domainEntity.status = raw.status;
    domainEntity.promotionTier = raw.promotionTier;
    domainEntity.soldAt = raw.soldAt;
    domainEntity.soldPrice =
      raw.soldPrice !== null ? Number(raw.soldPrice) : null;
    domainEntity.expiresAt = raw.expiresAt;
    domainEntity.publishedAt = raw.publishedAt;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;
    domainEntity.deletedAt = raw.deletedAt;
    return domainEntity;
  }

  static toPersistence(domainEntity: CarPost): CarPostEntity {
    const user = new UserEntity();
    user.id = Number(domainEntity.user.id);

    const model = new ModelEntity();
    model.id = domainEntity.model.id;

    let engineType: EngineTypeEntity | null = null;
    if (domainEntity.engineType) {
      engineType = new EngineTypeEntity();
      engineType.id = domainEntity.engineType.id;
    }

    const fuelType = new FuelTypeEntity();
    fuelType.id = domainEntity.fuelType.id;

    let transmission: TransmissionEntity | null = null;
    if (domainEntity.transmission) {
      transmission = new TransmissionEntity();
      transmission.id = domainEntity.transmission.id;
    }

    let drivetrain: DrivetrainEntity | null = null;
    if (domainEntity.drivetrain) {
      drivetrain = new DrivetrainEntity();
      drivetrain.id = domainEntity.drivetrain.id;
    }

    let carType: CarTypeEntity | null = null;
    if (domainEntity.carType) {
      carType = new CarTypeEntity();
      carType.id = domainEntity.carType.id;
    }

    let emissionClass: EmissionClassEntity | null = null;
    if (domainEntity.emissionClass) {
      emissionClass = new EmissionClassEntity();
      emissionClass.id = domainEntity.emissionClass.id;
    }

    let originCountry: CountryEntity | null = null;
    if (domainEntity.originCountry) {
      originCountry = new CountryEntity();
      originCountry.id = domainEntity.originCountry.id;
    }

    let locationCountry: CountryEntity | null = null;
    if (domainEntity.locationCountry) {
      locationCountry = new CountryEntity();
      locationCountry.id = domainEntity.locationCountry.id;
    }

    let locationRegion: RegionEntity | null = null;
    if (domainEntity.locationRegion) {
      locationRegion = new RegionEntity();
      locationRegion.id = domainEntity.locationRegion.id;
    }

    const persistenceEntity = new CarPostEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.user = user;
    persistenceEntity.title = domainEntity.title;
    persistenceEntity.model = model;
    persistenceEntity.engineType = engineType;
    persistenceEntity.fuelType = fuelType;
    persistenceEntity.year = domainEntity.year;
    persistenceEntity.color = domainEntity.color;
    persistenceEntity.mileage = domainEntity.mileage;
    persistenceEntity.price = domainEntity.price;
    persistenceEntity.transmission = transmission;
    persistenceEntity.drivetrain = drivetrain;
    persistenceEntity.carType = carType;
    persistenceEntity.emissionClass = emissionClass;
    persistenceEntity.registrationValidUntil =
      domainEntity.registrationValidUntil;
    persistenceEntity.originCountry = originCountry;
    persistenceEntity.description = domainEntity.description;
    persistenceEntity.markings = domainEntity.markings;
    persistenceEntity.locationCountry = locationCountry;
    persistenceEntity.locationRegion = locationRegion;
    persistenceEntity.locationAddress = domainEntity.locationAddress;
    persistenceEntity.status = domainEntity.status;
    persistenceEntity.promotionTier = domainEntity.promotionTier;
    persistenceEntity.soldAt = domainEntity.soldAt;
    persistenceEntity.soldPrice = domainEntity.soldPrice;
    persistenceEntity.expiresAt = domainEntity.expiresAt;
    persistenceEntity.publishedAt = domainEntity.publishedAt;
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;
    persistenceEntity.deletedAt = domainEntity.deletedAt as Date;
    return persistenceEntity;
  }
}
