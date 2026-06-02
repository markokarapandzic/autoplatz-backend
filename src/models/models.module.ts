import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { ModelsService } from './models.service';
import { ModelsController } from './models.controller';
import { RelationalModelPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalModelPersistenceModule,
  ],
  controllers: [ModelsController],
  providers: [ModelsService],
  exports: [ModelsService, RelationalModelPersistenceModule],
})
export class ModelsModule {}
