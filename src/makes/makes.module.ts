import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { MakesService } from './makes.service';
import { MakesController } from './makes.controller';
import { RelationalMakePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalMakePersistenceModule,
  ],
  controllers: [MakesController],
  providers: [MakesService],
  exports: [MakesService, RelationalMakePersistenceModule],
})
export class MakesModule {}
