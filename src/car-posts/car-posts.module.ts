import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { CarPostsService } from './car-posts.service';
import { CarPostsController } from './car-posts.controller';
import { RelationalCarPostPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalCarPostPersistenceModule,
  ],
  controllers: [CarPostsController],
  providers: [CarPostsService],
  exports: [CarPostsService, RelationalCarPostPersistenceModule],
})
export class CarPostsModule {}
