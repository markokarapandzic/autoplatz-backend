import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { CarPostOptionsService } from './car-post-options.service';
import { CarPostOptionsController } from './car-post-options.controller';
import { RelationalCarPostOptionPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalCarPostOptionPersistenceModule,
  ],
  controllers: [CarPostOptionsController],
  providers: [CarPostOptionsService],
  exports: [CarPostOptionsService, RelationalCarPostOptionPersistenceModule],
})
export class CarPostOptionsModule {}
