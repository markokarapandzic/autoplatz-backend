import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { EmissionClassesService } from './emission-classes.service';
import { EmissionClassesController } from './emission-classes.controller';
import { RelationalEmissionClassPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalEmissionClassPersistenceModule,
  ],
  controllers: [EmissionClassesController],
  providers: [EmissionClassesService],
  exports: [EmissionClassesService, RelationalEmissionClassPersistenceModule],
})
export class EmissionClassesModule {}
