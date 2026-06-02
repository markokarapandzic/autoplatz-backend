import { Module } from '@nestjs/common';
import { DrivetrainRepository } from '../drivetrain.repository';
import { DrivetrainRelationalRepository } from './repositories/drivetrain.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DrivetrainEntity } from './entities/drivetrain.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DrivetrainEntity])],
  providers: [
    {
      provide: DrivetrainRepository,
      useClass: DrivetrainRelationalRepository,
    },
  ],
  exports: [DrivetrainRepository],
})
export class RelationalDrivetrainPersistenceModule {}
