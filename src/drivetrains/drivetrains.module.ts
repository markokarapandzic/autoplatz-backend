import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { DrivetrainsService } from './drivetrains.service';
import { DrivetrainsController } from './drivetrains.controller';
import { RelationalDrivetrainPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalDrivetrainPersistenceModule,
  ],
  controllers: [DrivetrainsController],
  providers: [DrivetrainsService],
  exports: [DrivetrainsService, RelationalDrivetrainPersistenceModule],
})
export class DrivetrainsModule {}
