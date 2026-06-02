import { Module } from '@nestjs/common';
import { CarTypeRepository } from '../car-type.repository';
import { CarTypeRelationalRepository } from './repositories/car-type.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarTypeEntity } from './entities/car-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarTypeEntity])],
  providers: [
    {
      provide: CarTypeRepository,
      useClass: CarTypeRelationalRepository,
    },
  ],
  exports: [CarTypeRepository],
})
export class RelationalCarTypePersistenceModule {}
