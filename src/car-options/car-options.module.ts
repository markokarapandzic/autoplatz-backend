import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { CarOptionsService } from './car-options.service';
import { CarOptionsController } from './car-options.controller';
import { RelationalCarOptionPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalCarOptionPersistenceModule,
  ],
  controllers: [CarOptionsController],
  providers: [CarOptionsService],
  exports: [CarOptionsService, RelationalCarOptionPersistenceModule],
})
export class CarOptionsModule {}
