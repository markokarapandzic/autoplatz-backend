import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { FuelTypesService } from './fuel-types.service';
import { FuelTypesController } from './fuel-types.controller';
import { RelationalFuelTypePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalFuelTypePersistenceModule,
  ],
  controllers: [FuelTypesController],
  providers: [FuelTypesService],
  exports: [FuelTypesService, RelationalFuelTypePersistenceModule],
})
export class FuelTypesModule {}
