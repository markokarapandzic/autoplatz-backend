import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EmissionClassEntity } from '../../../../emission-classes/infrastructure/persistence/relational/entities/emission-class.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EmissionClassSeedService {
  constructor(
    @InjectRepository(EmissionClassEntity)
    private repository: Repository<EmissionClassEntity>,
  ) {}

  async run() {
    const emissionClasses = [
      'EURO 1',
      'EURO 2',
      'EURO 3',
      'EURO 4',
      'EURO 5',
      'EURO 6',
    ];

    for (const name of emissionClasses) {
      const existing = await this.repository.findOne({ where: { name } });
      if (!existing) {
        await this.repository.save(this.repository.create({ name }));
      }
    }
  }
}
