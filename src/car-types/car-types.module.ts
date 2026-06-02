import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { CarTypesService } from './car-types.service';
import { CarTypesController } from './car-types.controller';
import { RelationalCarTypePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalCarTypePersistenceModule,
  ],
  controllers: [CarTypesController],
  providers: [CarTypesService],
  exports: [CarTypesService, RelationalCarTypePersistenceModule],
})
export class CarTypesModule {}
