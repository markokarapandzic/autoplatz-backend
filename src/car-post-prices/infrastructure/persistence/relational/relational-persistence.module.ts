import { Module } from '@nestjs/common';
import { CarPostPriceRepository } from '../car-post-price.repository';
import { CarPostPriceRelationalRepository } from './repositories/car-post-price.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarPostPriceEntity } from './entities/car-post-price.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarPostPriceEntity])],
  providers: [
    {
      provide: CarPostPriceRepository,
      useClass: CarPostPriceRelationalRepository,
    },
  ],
  exports: [CarPostPriceRepository],
})
export class RelationalCarPostPricePersistenceModule {}
