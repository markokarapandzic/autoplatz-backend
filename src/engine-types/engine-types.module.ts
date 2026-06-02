import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { EngineTypesService } from './engine-types.service';
import { EngineTypesController } from './engine-types.controller';
import { RelationalEngineTypePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalEngineTypePersistenceModule,
  ],
  controllers: [EngineTypesController],
  providers: [EngineTypesService],
  exports: [EngineTypesService, RelationalEngineTypePersistenceModule],
})
export class EngineTypesModule {}
