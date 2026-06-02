import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EngineTypeEntity } from '../../../../engine-types/infrastructure/persistence/relational/entities/engine-type.entity';
import { ModelEntity } from '../../../../models/infrastructure/persistence/relational/entities/model.entity';
import { FuelTypeEntity } from '../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';
import { EngineTypeSeedService } from './engine-type-seed.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([EngineTypeEntity, ModelEntity, FuelTypeEntity]),
  ],
  providers: [EngineTypeSeedService],
  exports: [EngineTypeSeedService],
})
export class EngineTypeSeedModule {}
