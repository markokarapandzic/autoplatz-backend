import { Module } from '@nestjs/common';
import { CarPostRepository } from '../car-post.repository';
import { CarPostRelationalRepository } from './repositories/car-post.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarPostEntity } from './entities/car-post.entity';
import { CarPostPriceSubscriber } from './subscribers/car-post-price.subscriber';

@Module({
  imports: [TypeOrmModule.forFeature([CarPostEntity])],
  providers: [
    {
      provide: CarPostRepository,
      useClass: CarPostRelationalRepository,
    },
    CarPostPriceSubscriber,
  ],
  exports: [CarPostRepository],
})
export class RelationalCarPostPersistenceModule {}
