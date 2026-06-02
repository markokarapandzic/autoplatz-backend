import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DrivetrainEntity } from '../../../../drivetrains/infrastructure/persistence/relational/entities/drivetrain.entity';
import { DrivetrainSeedService } from './drivetrain-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([DrivetrainEntity])],
  providers: [DrivetrainSeedService],
  exports: [DrivetrainSeedService],
})
export class DrivetrainSeedModule {}
