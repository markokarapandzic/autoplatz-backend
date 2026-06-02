import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelTypeEntity } from '../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';
import { FuelTypeSeedService } from './fuel-type-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([FuelTypeEntity])],
  providers: [FuelTypeSeedService],
  exports: [FuelTypeSeedService],
})
export class FuelTypeSeedModule {}
