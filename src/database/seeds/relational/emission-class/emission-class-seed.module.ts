import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmissionClassEntity } from '../../../../emission-classes/infrastructure/persistence/relational/entities/emission-class.entity';
import { EmissionClassSeedService } from './emission-class-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([EmissionClassEntity])],
  providers: [EmissionClassSeedService],
  exports: [EmissionClassSeedService],
})
export class EmissionClassSeedModule {}
