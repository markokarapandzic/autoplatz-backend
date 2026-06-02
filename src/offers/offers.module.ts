import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { OffersService } from './offers.service';
import { OffersController } from './offers.controller';
import { RelationalOfferPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalOfferPersistenceModule,
  ],
  controllers: [OffersController],
  providers: [OffersService],
  exports: [OffersService, RelationalOfferPersistenceModule],
})
export class OffersModule {}
