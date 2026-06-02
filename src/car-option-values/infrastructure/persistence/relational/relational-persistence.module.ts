import { Module } from '@nestjs/common';
import { CarOptionValueRepository } from '../car-option-value.repository';
import { CarOptionValueRelationalRepository } from './repositories/car-option-value.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarOptionValueEntity } from './entities/car-option-value.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarOptionValueEntity])],
  providers: [
    {
      provide: CarOptionValueRepository,
      useClass: CarOptionValueRelationalRepository,
    },
  ],
  exports: [CarOptionValueRepository],
})
export class RelationalCarOptionValuePersistenceModule {}
