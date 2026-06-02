import { Module } from '@nestjs/common';
import { CarOptionRepository } from '../car-option.repository';
import { CarOptionRelationalRepository } from './repositories/car-option.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarOptionEntity } from './entities/car-option.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarOptionEntity])],
  providers: [
    {
      provide: CarOptionRepository,
      useClass: CarOptionRelationalRepository,
    },
  ],
  exports: [CarOptionRepository],
})
export class RelationalCarOptionPersistenceModule {}
