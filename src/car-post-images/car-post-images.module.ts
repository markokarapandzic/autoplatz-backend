import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { CarPostImagesService } from './car-post-images.service';
import { CarPostImagesController } from './car-post-images.controller';
import { RelationalCarPostImagePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalCarPostImagePersistenceModule,
  ],
  controllers: [CarPostImagesController],
  providers: [CarPostImagesService],
  exports: [CarPostImagesService, RelationalCarPostImagePersistenceModule],
})
export class CarPostImagesModule {}
