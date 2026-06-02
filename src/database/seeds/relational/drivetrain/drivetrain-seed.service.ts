import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DrivetrainEntity } from '../../../../drivetrains/infrastructure/persistence/relational/entities/drivetrain.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DrivetrainSeedService {
  constructor(
    @InjectRepository(DrivetrainEntity)
    private repository: Repository<DrivetrainEntity>,
  ) {}

  async run() {
    const drivetrains = ['FWD', 'RWD', 'AWD', '4x4'];

    for (const name of drivetrains) {
      const existing = await this.repository.findOne({ where: { name } });
      if (!existing) {
        await this.repository.save(this.repository.create({ name }));
      }
    }
  }
}
