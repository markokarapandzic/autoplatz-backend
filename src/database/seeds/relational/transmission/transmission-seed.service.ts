import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TransmissionEntity } from '../../../../transmissions/infrastructure/persistence/relational/entities/transmission.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TransmissionSeedService {
  constructor(
    @InjectRepository(TransmissionEntity)
    private repository: Repository<TransmissionEntity>,
  ) {}

  async run() {
    const transmissions = ['Manual', 'Automatic', 'CVT', 'DSG'];

    for (const name of transmissions) {
      const existing = await this.repository.findOne({ where: { name } });
      if (!existing) {
        await this.repository.save(this.repository.create({ name }));
      }
    }
  }
}
