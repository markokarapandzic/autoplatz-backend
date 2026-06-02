import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { CarOptionValuesService } from './car-option-values.service';
import { CarOptionValuesController } from './car-option-values.controller';
import { RelationalCarOptionValuePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalCarOptionValuePersistenceModule,
  ],
  controllers: [CarOptionValuesController],
  providers: [CarOptionValuesService],
  exports: [CarOptionValuesService, RelationalCarOptionValuePersistenceModule],
})
export class CarOptionValuesModule {}
