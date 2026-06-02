import { Module } from '@nestjs/common';
import { FavouriteRepository } from '../favourite.repository';
import { FavouriteRelationalRepository } from './repositories/favourite.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FavouriteEntity } from './entities/favourite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FavouriteEntity])],
  providers: [
    {
      provide: FavouriteRepository,
      useClass: FavouriteRelationalRepository,
    },
  ],
  exports: [FavouriteRepository],
})
export class RelationalFavouritePersistenceModule {}
