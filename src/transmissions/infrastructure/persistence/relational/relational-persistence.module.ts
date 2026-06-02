import { Module } from '@nestjs/common';
import { TransmissionRepository } from '../transmission.repository';
import { TransmissionRelationalRepository } from './repositories/transmission.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransmissionEntity } from './entities/transmission.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TransmissionEntity])],
  providers: [
    {
      provide: TransmissionRepository,
      useClass: TransmissionRelationalRepository,
    },
  ],
  exports: [TransmissionRepository],
})
export class RelationalTransmissionPersistenceModule {}
