import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransmissionEntity } from '../../../../transmissions/infrastructure/persistence/relational/entities/transmission.entity';
import { TransmissionSeedService } from './transmission-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([TransmissionEntity])],
  providers: [TransmissionSeedService],
  exports: [TransmissionSeedService],
})
export class TransmissionSeedModule {}
