import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegionEntity } from '../../../../regions/infrastructure/persistence/relational/entities/region.entity';
import { CountryEntity } from '../../../../countries/infrastructure/persistence/relational/entities/country.entity';
import { RegionSeedService } from './region-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([RegionEntity, CountryEntity])],
  providers: [RegionSeedService],
  exports: [RegionSeedService],
})
export class RegionSeedModule {}
