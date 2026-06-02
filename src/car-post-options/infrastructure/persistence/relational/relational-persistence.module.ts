import { Module } from '@nestjs/common';
import { CarPostOptionRepository } from '../car-post-option.repository';
import { CarPostOptionRelationalRepository } from './repositories/car-post-option.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarPostOptionEntity } from './entities/car-post-option.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarPostOptionEntity])],
  providers: [
    {
      provide: CarPostOptionRepository,
      useClass: CarPostOptionRelationalRepository,
    },
  ],
  exports: [CarPostOptionRepository],
})
export class RelationalCarPostOptionPersistenceModule {}
