import { Module } from '@nestjs/common';
import { OfferRepository } from '../offer.repository';
import { OfferRelationalRepository } from './repositories/offer.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OfferEntity } from './entities/offer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OfferEntity])],
  providers: [
    {
      provide: OfferRepository,
      useClass: OfferRelationalRepository,
    },
  ],
  exports: [OfferRepository],
})
export class RelationalOfferPersistenceModule {}
