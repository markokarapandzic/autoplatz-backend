import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { FavouritesService } from './favourites.service';
import { FavouritesController } from './favourites.controller';
import { RelationalFavouritePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalFavouritePersistenceModule,
  ],
  controllers: [FavouritesController],
  providers: [FavouritesService],
  exports: [FavouritesService, RelationalFavouritePersistenceModule],
})
export class FavouritesModule {}
