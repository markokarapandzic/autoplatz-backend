import {
  // do not remove this comment
  Module,
} from '@nestjs/common';
import { TransmissionsService } from './transmissions.service';
import { TransmissionsController } from './transmissions.controller';
import { RelationalTransmissionPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    // do not remove this comment
    RelationalTransmissionPersistenceModule,
  ],
  controllers: [TransmissionsController],
  providers: [TransmissionsService],
  exports: [TransmissionsService, RelationalTransmissionPersistenceModule],
})
export class TransmissionsModule {}
