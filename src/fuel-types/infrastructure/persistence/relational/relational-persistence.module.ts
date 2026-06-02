import { Module } from '@nestjs/common';
import { FuelTypeRepository } from '../fuel-type.repository';
import { FuelTypeRelationalRepository } from './repositories/fuel-type.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelTypeEntity } from './entities/fuel-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FuelTypeEntity])],
  providers: [
    {
      provide: FuelTypeRepository,
      useClass: FuelTypeRelationalRepository,
    },
  ],
  exports: [FuelTypeRepository],
})
export class RelationalFuelTypePersistenceModule {}
