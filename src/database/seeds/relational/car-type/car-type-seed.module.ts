import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarTypeEntity } from '../../../../car-types/infrastructure/persistence/relational/entities/car-type.entity';
import { CarTypeSeedService } from './car-type-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([CarTypeEntity])],
  providers: [CarTypeSeedService],
  exports: [CarTypeSeedService],
})
export class CarTypeSeedModule {}
