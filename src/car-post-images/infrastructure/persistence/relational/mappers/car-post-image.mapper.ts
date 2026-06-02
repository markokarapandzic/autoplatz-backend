import { CarPostImage } from '../../../../domain/car-post-image';
import { CarPostImageEntity } from '../entities/car-post-image.entity';
import { FileMapper } from '../../../../../files/infrastructure/persistence/relational/mappers/file.mapper';
import { FileEntity } from '../../../../../files/infrastructure/persistence/relational/entities/file.entity';

export class CarPostImageMapper {
  static toDomain(raw: CarPostImageEntity): CarPostImage {
    const domainEntity = new CarPostImage();
    domainEntity.id = raw.id;
    domainEntity.file = FileMapper.toDomain(raw.file);
    domainEntity.isPrimary = raw.isPrimary;
    domainEntity.sortOrder = raw.sortOrder;
    domainEntity.createdAt = raw.createdAt;
    if (raw.carPost) {
      domainEntity.carPostId = raw.carPost.id;
    }
    return domainEntity;
  }

  static toPersistence(domainEntity: CarPostImage): CarPostImageEntity {
    const file = new FileEntity();
    file.id = domainEntity.file.id;

    const persistenceEntity = new CarPostImageEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.file = file;
    persistenceEntity.isPrimary = domainEntity.isPrimary;
    persistenceEntity.sortOrder = domainEntity.sortOrder;
    persistenceEntity.createdAt = domainEntity.createdAt;
    return persistenceEntity;
  }
}
