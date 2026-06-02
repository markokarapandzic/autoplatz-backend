import { Module } from '@nestjs/common';
import { CarPostImageRepository } from '../car-post-image.repository';
import { CarPostImageRelationalRepository } from './repositories/car-post-image.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarPostImageEntity } from './entities/car-post-image.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarPostImageEntity])],
  providers: [
    {
      provide: CarPostImageRepository,
      useClass: CarPostImageRelationalRepository,
    },
  ],
  exports: [CarPostImageRepository],
})
export class RelationalCarPostImagePersistenceModule {}
