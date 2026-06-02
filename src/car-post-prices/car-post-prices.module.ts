import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { CarPostPricesService } from './car-post-prices.service';
import { CarPostPricesController } from './car-post-prices.controller';
import { RelationalCarPostPricePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalCarPostPricePersistenceModule,
  ],
  controllers: [CarPostPricesController],
  providers: [CarPostPricesService],
  exports: [CarPostPricesService, RelationalCarPostPricePersistenceModule],
})
export class CarPostPricesModule {}
